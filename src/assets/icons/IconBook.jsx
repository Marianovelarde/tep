const IconBook = ({ width = 24, ...props }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={width}
      fill="none"
      version="1.1"
      viewBox="0 0 30 30"
    >
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M1 5.567h8.4c1.485 0 2.91.512 3.96 1.424C14.41 7.903 15 9.14 15 10.43v17.018c0-.967-.443-1.894-1.23-2.578-.788-.684-1.856-1.068-2.97-1.068H1z"
      ></path>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M29 5.567h-8.4c-1.485 0-2.91.512-3.96 1.424C15.59 7.903 15 9.14 15 10.43v17.018c0-.967.443-1.894 1.23-2.578.788-.684 1.856-1.068 2.97-1.068H29z"
      ></path>
    </svg>
  );
}

export default IconBook;