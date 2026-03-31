const express = require("express");
const router = express.Router();
const posts = require("../data");


function findPost(req, res, next) {
  const id = req.params.id;
  const post = posts.find(post => post.id === id);


// INDEX → GET /posts
router.get("/", (req, res) => {
  res.send("Lista dei post");
  res.json(posts)
});

// SHOW → GET /posts/:id
router.get("/:id", (req, res) => {
  const id = req.params.id;
  res.send(`Mostra post ${id}`)
});

// STORE → POST /posts
router.post("/", (req, res) => {
  res.send("Crea nuovo post");
});

// UPDATE → PUT /posts/:id
router.put("/:id", (req, res) => {
  const id = req.params.id;
  res.send(`Modifica del post ${id}`);
});

// DESTROY → DELETE /posts/:id
router.delete("/:id", (req, res) => {
  const id = req.params.id;
  res.send(`Cancella post ${id}`);
});

module.exports = router;