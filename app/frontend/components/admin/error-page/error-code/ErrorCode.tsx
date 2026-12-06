export default function ErrorCode({ code }: { code: string }) {
  return (
    <span aria-hidden="true" className="error-numeral">
      {code}
    </span>
  );
}
