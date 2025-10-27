import express from 'express'
import Post from '../models/post.js';
import authprotect from '../middleware/authMiddleware.js';

const postRouter = express.Router();

postRouter.get('/', async(req,res)=>{
    const posts = await Post.find().populate('author','username');
    res.json(posts);
})

postRouter.get('/:id', async(req,res)=>{
   const post = await Post.findById(req.params.id).populate('author',"username");
   res.json(post)
});

postRouter.post('/create', authprotect, async (req,res)=>{
    const {title, content}= req.body;

    const post = new Post({
        title: title,
        content: content,
        author: req.user.id
    });
    await post.save();
    res.json(post)
})

postRouter.put('/:id', authprotect, async (req, res) => {
  const { title, content } = req.body;

  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post Not Found' });

    if (post.author.toString() !== req.user.id) {
      return res.status(403).json({ message: 'You are not the author' });
    }

    const updatedPost = await Post.findByIdAndUpdate(
      req.params.id,           
      { title, content },    
      { new: true, runValidators: true } 
    );

    res.json({ success: true, post: updatedPost });

  } catch (error) {
    console.error("Update Post Error:", error);
    res.status(500).json({ success: false, message: 'Something went wrong!', error: error.message });
  }
});


export default postRouter

