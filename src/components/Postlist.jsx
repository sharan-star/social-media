import { useContext, useEffect, useState } from "react";
import Post from "./Post";
import { PostList as postlistdata } from "../store/Post-list-store";
import Welcomemsg from "../store/Welcomemsg";
import Loadspinner from "./Loadspinner";
import { useLoaderData } from "react-router-dom";
const Postlist = () => {
  const postList =useLoaderData();
  return (
    <>
      {postList.length === 0 && <Welcomemsg />}
      {postList.map((post) => (
        <Post key={post.id} post={post} />
      ))}
    </>
  );
};

export const postLoader = () => {
  return fetch("https://dummyjson.com/posts")
    .then((res) => res.json())
    .then((data) => {
      return data.posts;
    });
};
export default Postlist;
