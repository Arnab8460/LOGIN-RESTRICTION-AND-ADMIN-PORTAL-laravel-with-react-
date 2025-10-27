import './bootstrap';
import '../css/app.css';
import { createRoot } from 'react-dom/client';
import { createInertiaApp } from '@inertiajs/react';
import axios from "axios";

axios.defaults.withCredentials = true;
axios.defaults.headers.common["X-Requested-With"] = "XMLHttpRequest";
axios.defaults.baseURL = "http://localhost:8000";

// ✅ Preload all .jsx pages (including nested folders like Auth/Login.jsx)
const pages = import.meta.glob('./Pages/**/*.jsx');

createInertiaApp({
    // ✅ Correct way to resolve pages dynamically
    resolve: name => pages[`./Pages/${name}.jsx`](),
    setup({ el, App, props }) {
        createRoot(el).render(<App {...props} />);
    },
});
