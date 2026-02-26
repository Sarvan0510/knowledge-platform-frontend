import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";

import Layout from "./components/layout";

import Login from "./pages/login";
import Signup from "./pages/signup";
import Dashboard from "./pages/dashboard";
import CreateArticle from "./pages/createArticle";
import ArticleView from "./pages/articleView";
import EditArticle from "./pages/editArticle";

export default function App() {

    return (
        <BrowserRouter>

            <Routes>

                <Route path="/" element={
                    <Layout><Dashboard /></Layout>
                } />

                <Route path="/login" element={
                    <Layout><Login /></Layout>
                } />

                <Route path="/signup" element={
                    <Layout><Signup /></Layout>
                } />

                <Route path="/create" element={
                    <Layout><CreateArticle /></Layout>
                } />

                <Route path="/article/:id" element={
                    <Layout><ArticleView /></Layout>
                } />

                <Route path="/edit/:id" element={
                    <Layout><EditArticle /></Layout>
                } />

            </Routes>

        </BrowserRouter>
    );
}