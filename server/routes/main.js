const express = require("express");
const router = express.Router();
const Post = require("../models/Post");

/**
 * GET ROUTE
 * HOME
 */
router.get("", async (req, res) => {
  try {
    const locals = {
      title: "Nodejs blog",
      description: "simple blog with nodejs, express, mongodb",
    };
    let perPage = 5;
    let page = req.query.page || 1;

    const data = await Post.aggregate([{ $sort: { createdAt: -1 } }])
      .skip(perPage * page - perPage)
      .limit(perPage)
      .exec();

    const count = await Post.countDocuments();
    const nextPage = parseInt(page) + 1;
    const hasNextPage = nextPage <= Math.ceil(count / perPage);

    res.render("index", {
      locals,
      data,
      current: page,
      nextPage: hasNextPage ? nextPage : null,
    }); // app automatically looks for views/index.ejs
  } catch (error) {
    console.log(error);
  }
});

router.get("/about", (req, res) => {
  res.render("about"); // app automatically looks for views/about.ejs
});

router.get("/contact", (req, res) => {
  res.render("contact");
});

/**
 * GET ROUTE
 * Post: id
 */

router.get("/post/:id", async (req, res) => {
  try {
    let slug = req.params.id;

    const data = await Post.findById({ _id: slug });

    const locals = {
      title: data.title,
      description: "simple blog with nodejs, express, mongodb",
    };

    res.render("post", { locals, data }); // app automatically looks for views/index.ejs
  } catch (error) {
    console.log(error);
  }
});

/**
 * Post
 * Post: searchTerm
 */

router.post("/search", async (req, res) => {
  try {
    const locals = {
      title: "Search",
      description: "simple blog with nodejs, express, mongodb",
    };

    let searchTerm = req.body.searchTerm;
    let searchNoSpecialChar = searchTerm.replace(/[^a-zA-Z0-9]/g, "");

    const data = await Post.find({
      $or: [
        { title: { $regex: new RegExp(searchNoSpecialChar, "i") } },
        { body: { $regex: new RegExp(searchNoSpecialChar, "i") } },
      ],
    });
    res.render("search", { locals, data }); // app automatically looks for views/index.ejs
  } catch (error) {
    console.log(error);
  }
});

// function insertPostData() {
//   post.insertMany([
//     {
//       title: "Building a blog",
//       body: "This is a body text",
//     },
//     {
//       title: "Building a blog 2",
//       body: "This is a body text2",
//     },
//     {
//       title: "Building a blog3",
//       body: "This is a body text3",
//     },
//     {
//       title: "Building a blog4",
//       body: "This is a body text4",
//     },
//   ]);
// }

// insertPostData();

module.exports = router;
