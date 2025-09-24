import { Form, redirect } from "react-router-dom";

const Createpost = () => {
  // const { addPost } = useContext(PostList);

  return (
    <Form method="POST" className="create-post">
      <div className="mb-3">
        <label htmlFor="userId" className="form-label">
          Enter your userId here
        </label>
        <textarea
          type="text"
          name="userId"
          className="form-control"
          id="userId"
          placeholder="your user Id"
        />
      </div>

      <div className="mb-3">
        <label htmlFor="title" className="form-label">
          Post Title
        </label>
        <input
          type="text"
          name="title"
          className="form-control"
          id="title"
          aria-describedby="How are you feeling today..."
        />
      </div>

      <div className="mb-3">
        <label htmlFor="body" className="form-label">
          Post Content
        </label>
        <textarea
          type="text"
          name="body"
          rows="4"
          className="form-control"
          id="body"
          placeholder="Tell us more about it"
        />
      </div>
      <div className="mb-3">
        <label htmlFor="reactions" className="form-label">
          number of reactions
        </label>
        <textarea
          type="text"
          name="ractions"
          className="form-control"
          id="reactins"
          placeholder="how many people rected to this post"
        />
      </div>

      <div className="mb-3">
        <label htmlFor="body" className="form-label">
          enter your hashtags here
        </label>
        <textarea
          type="text"
          name="tags"
          className="form-control"
          id="tags"
          placeholder="please enter tags using space"
        />
      </div>
      <button type="submit" className="btn btn-primary">
        post
      </button>
    </Form>
  );
};

export async function createPostAction(data) {
  const formData = await data.request.formData();
  const postData = Object.fromEntries(formData);
  postData.tags = postData.tags.split(" ");
  console.log(postData);
  fetch("https://dummyjson.com/posts/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(postData),
  })
    .then((res) => res.json())
    .then((post) => {
      console.log(post);
    });
  return redirect("/");
}
export default Createpost;
