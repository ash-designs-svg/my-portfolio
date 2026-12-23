// Marks something Ashdeep still needs to add. Shows on preview links only, never on the live site.
export default function Todo({ children }) {
  if (!__SHOW_TODOS__) return null;
  return (
    <div className="todo">
      <strong>To add</strong>
      <span>{children}</span>
    </div>
  );
}
