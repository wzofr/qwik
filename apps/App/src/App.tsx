import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css'
import { Layout } from '@/components/layouts';
import { Home, TemplateEditor, Templates, Exports, Login } from '@/routes';
import '@/components/modals/index.ts';
import NiceModal from '@ebay/nice-modal-react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { RoutesProtected, ThemeContextProvider } from './components/providers';
import { Toaster } from 'react-hot-toast';
import { Test } from './routes/v2';

const queryClient = new QueryClient();

function App() {

  return (
    <QueryClientProvider client={queryClient}>
      <Toaster
        position='bottom-right'
        reverseOrder={false}
        toastOptions={{
          className: 'bg-black! text-white! rounded-2xl! text-sm! font-light! border border-muted/70'
        }}
      />
      <ThemeContextProvider />
      <BrowserRouter>
        <Layout.Main>
          <NiceModal.Provider>

            <RoutesProtected>
              <Routes>
                <Route path={'/'} Component={Home} />
                <Route path={'/gallery'} Component={Home} />
                <Route path={'/templates'} Component={Templates} />
                <Route path={'/templates/editor'} Component={TemplateEditor} />
                <Route path={'/history-exports'} Component={Exports} />
              </Routes>
            </RoutesProtected>

            <Routes>
              <Route path={'/i/login'} Component={Login} />
              <Route path={'/compose/start'} Component={Test} />
            </Routes>

          </NiceModal.Provider>
        </Layout.Main>
      </BrowserRouter >
    </QueryClientProvider >
  );
};

export default App
