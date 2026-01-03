import { BrowserRouter } from "react-router-dom";
import PostState from "./Context/PostState";
import App from "./App";
import ReactDOM from "react-dom/client";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <PostState>
      <App />
    </PostState>
  </BrowserRouter>
);
