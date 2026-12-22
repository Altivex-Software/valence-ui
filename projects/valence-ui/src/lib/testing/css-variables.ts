/** Sets CSS variables on the document root and returns the function that removes them. */
export function setCssVariables(variables: Record<string, string>): () => void {
  const style = document.documentElement.style;
  Object.entries(variables).forEach(([name, value]) => style.setProperty(name, value));
  return () => Object.keys(variables).forEach(name => style.removeProperty(name));
}
