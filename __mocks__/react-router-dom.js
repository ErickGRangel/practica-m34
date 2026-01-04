module.exports = {
  Link: 'a',
  MemoryRouter: ({ children }) => children,
  Routes: ({ children }) => children,
  Route: () => null,
  useNavigate: () => () => {},
  useLocation: () => ({ pathname: '/' }),
  useParams: () => ({ id: '123' }),
};
