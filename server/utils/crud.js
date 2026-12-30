import { Router } from "express";
import { z } from "zod";
import { orNotFound, sendSuccess, sendCreated, sendUpdated, sendNoContent } from "./response.js";

const bulkSchema = z.object({ ids: z.array(z.string().min(1)).min(1) });
const publishSchema = z.object({ published: z.boolean() });

// One small factory for the admin list / create / update / delete screens.
export function crudRouter({
  Model,
  schema,
  populate = [],
  sort = { createdAt: -1 },
  name = "Record",
  softDelete = false,
  publishable = false,
  beforeDelete,
  extend,
}) 

{
  const router = Router();

  const clean = (body) => {
    const data = schema.parse(body);
    if (data.publishedAt === null) delete data.publishedAt;
    return data;
  };

  const remove = async (id) => {
    await beforeDelete?.(id);
    return softDelete ? Model.findByIdAndUpdate(id, { deletedAt: new Date() }) : Model.findByIdAndDelete(id);
  };

  router.get("/", async (req, res) =>
    sendSuccess(res, `${name} list fetched`, await Model.find().populate(populate).sort(sort))
  );
  extend?.(router); // extra routes such as /categories must come before /:id

  router.post("/bulk/delete", async (req, res) => {
    let deleted = 0;
    for (const id of bulkSchema.parse(req.body).ids) if (await remove(id)) deleted += 1;
    return sendSuccess(res, "Deleted", { deleted });
  });

  router.get("/:id", async (req, res) =>
    sendSuccess(res, `${name} fetched`, orNotFound(await Model.findById(req.params.id).populate(populate), name))
  );

  router.post("/", async (req, res) => {
    const doc = await Model.create(clean(req.body));
    return sendCreated(res, `${name} created`, await doc.populate(populate));
  });

  router.put("/:id", async (req, res) => {
    const doc = await Model.findByIdAndUpdate(req.params.id, clean(req.body), { returnDocument: "after", runValidators: true });
    return sendUpdated(res, `${name} updated`, await orNotFound(doc, name).populate(populate));
  });

  if (publishable) {
    router.patch("/:id/publish", async (req, res) => {
      const { published } = publishSchema.parse(req.body);
      const doc = await Model.findByIdAndUpdate(
        req.params.id,
        { publishedAt: published ? new Date() : null },
        { returnDocument: "after" }
      );
      return sendUpdated(res, published ? `${name} published` : `${name} moved to draft`, orNotFound(doc, name));
    });
  }

  router.delete("/:id", async (req, res) => {
    orNotFound(await remove(req.params.id), name);
    return sendNoContent(res, `${name} deleted`);
  });
  return router;
  
}
