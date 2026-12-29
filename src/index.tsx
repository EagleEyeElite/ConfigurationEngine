import {createRoot} from 'react-dom/client';
import {Shell} from "./layout";
import Generator from './generator';

createRoot(document.getElementById('root')!).render(
  <Shell>
    <Generator/>
  </Shell>
);
