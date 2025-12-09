import { use, useOptimistic, useState } from 'react';
import Posts from './Posts';
import Pagination from './Pagination';
import './App.css'

// React 19: fetch once and read via use()
const postsPromise = fetch('https://jsonplaceholder.typicode.com/posts')
  .then((res) => res.json());

function App() {
  const posts = use(postsPromise);

  const [currentPage, setCurrentPage] = useState(1);
  const [optimisticPage, setOptimisticPage] = useOptimistic(currentPage, (_prev, next) => next);
  const postsPerPage = 9;

  const indexOfLastPost = optimisticPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = posts.slice(indexOfFirstPost, indexOfLastPost);

  const paginate = (pageNumber) => {
    setOptimisticPage(pageNumber);
    setCurrentPage(pageNumber);
  };

  return (
    <>
      <div className="heading">Blogs</div>
      <div className="container">
        <Posts posts={currentPosts} />
        <Pagination
          postsPerPage={postsPerPage}
          totalPosts={posts.length}
          activePage={optimisticPage}
          paginate={paginate}
        />
      </div>
    </>
  );
}

export default App
