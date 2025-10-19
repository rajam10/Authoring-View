import { createRoot } from 'react-dom/client';
import App from './App';
import { TreeProvider } from './context/TreeContext';
import './styles.css';
import 'react-quill/dist/quill.snow.css';

const container = document.getElementById('root');
const root = createRoot(container);
root.render(
    <TreeProvider>
      <App />
    </TreeProvider>
);
