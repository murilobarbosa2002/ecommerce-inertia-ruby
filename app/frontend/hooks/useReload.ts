export default function useReload(): () => void {
  return () => {
    window.location.reload();
  };
}
