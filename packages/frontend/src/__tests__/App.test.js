import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import App from '../App';

// Create a test query client
const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

// Mock fetch for tests
global.fetch = jest.fn();

// Helper to render App with Query Client
const renderApp = (initialTodos = []) => {
  global.fetch.mockImplementation((url, options) => {
    if (options?.method === 'POST') {
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve({ id: Date.now(), title: JSON.parse(options.body).title, completed: false }),
      });
    }
    if (options?.method === 'DELETE') {
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve({}),
      });
    }
    if (options?.method === 'PATCH') {
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve({}),
      });
    }
    return Promise.resolve({
      ok: true,
      json: () => Promise.resolve(initialTodos),
    });
  });

  const testQueryClient = createTestQueryClient();
  
  return render(
    <QueryClientProvider client={testQueryClient}>
      <App />
    </QueryClientProvider>
  );
};

test('renders TODO App heading', async () => {
  renderApp();
  const headingElement = await screen.findByText(/TODO App/i);
  expect(headingElement).toBeInTheDocument();
});

test('shows empty state message when no todos', async () => {
  renderApp([]);
  await waitFor(() => {
    expect(screen.getByText(/no todos yet/i)).toBeInTheDocument();
  });
});

test('calculates and displays correct incomplete count', async () => {
  const todos = [
    { id: 1, title: 'Todo 1', completed: false },
    { id: 2, title: 'Todo 2', completed: true },
    { id: 3, title: 'Todo 3', completed: false },
  ];
  
  renderApp(todos);
  
  await waitFor(() => {
    expect(screen.getByText(/2 items left/i)).toBeInTheDocument();
  });
});

test('calculates and displays correct completed count', async () => {
  const todos = [
    { id: 1, title: 'Todo 1', completed: false },
    { id: 2, title: 'Todo 2', completed: true },
    { id: 3, title: 'Todo 3', completed: true },
  ];
  
  renderApp(todos);
  
  await waitFor(() => {
    expect(screen.getByText(/2 completed/i)).toBeInTheDocument();
  });
});

test('deletes a todo when delete button is clicked', async () => {
  const user = userEvent.setup();
  const todos = [
    { id: 1, title: 'Todo to delete', completed: false },
  ];
  
  renderApp(todos);
  
  await waitFor(() => {
    expect(screen.getByText('Todo to delete')).toBeInTheDocument();
  });
  
  const deleteButtons = screen.getAllByRole('button', { name: /delete/i });
  await user.click(deleteButtons[0]);
  
  await waitFor(() => {
    expect(global.fetch).toHaveBeenCalledWith(
      expect.stringContaining('/1'),
      expect.objectContaining({ method: 'DELETE' })
    );
  });
});

test('shows error message when API request fails', async () => {
  global.fetch.mockRejectedValueOnce(new Error('API Error'));
  
  renderApp();
  
  await waitFor(() => {
    expect(screen.getByText(/error loading todos/i)).toBeInTheDocument();
  });
});

afterEach(() => {
  jest.clearAllMocks();
});
