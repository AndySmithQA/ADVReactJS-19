import { useEffect, useState, useOptimistic, useActionState } from "react";
import Blogs from "./Blogs";
import SubmitButton from "./SubmitButton";

const Home = () => {
    const [blogs, setBlogs] = useState(null);
    const [optimisticBlogs, addOptimisticBlog] = useOptimistic(
        blogs,
        (state, newBlog) => {
            return state ? [...state, { ...newBlog, id: Date.now() }] : [{ ...newBlog, id: Date.now() }];
        }
    );
    const url = "http://localhost:8000/blogs";

    useEffect(() => {
        fetch(url)
            .then((res) =>  res.json())
            .then((data) => setBlogs(data));
            }, [url]);
    
    // React 19 Form Action with useActionState
    const addBlog = async (prevState, formData) => {
        const blog = {
            title: formData.get('title'),
            body: formData.get('body'),
            author: formData.get('author')
        };

        // Optimistic update
        addOptimisticBlog(blog);

        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(blog)
            });

            if (response.ok) {
                const newBlog = await response.json();
                setBlogs(prevBlogs => prevBlogs ? [...prevBlogs, newBlog] : [newBlog]);
                return { success: true, message: 'Blog added successfully!' };
            }
            return { success: false, message: 'Failed to add blog' };
        } catch (error) {
            return { success: false, message: error.message };
        }
    };

    const [state, formAction] = useActionState(addBlog, { success: null, message: '' });

        return (
            <>
            <div className="home">
                {optimisticBlogs && <Blogs blogs={optimisticBlogs}  />}
            <h2 className="title">New Blog</h2><br />
            {state.message && (
                <p style={{ color: state.success ? 'green' : 'red' }}>{state.message}</p>
            )}
            <form action={formAction}>
        <label>Blog title:</label>
        <input 
          type="text" 
          required 
          name="title"
        /><br /><br />
        <label>Blog body:</label>
        <textarea
          required
          name="body"
        ></textarea><br /><br />
        <label>Blog author:</label>
        <input
            type="text"
            name="author"
        />
          <br /><br />
        <SubmitButton />
      </form>
      </div>
            </>
        );
}
export default Home;
