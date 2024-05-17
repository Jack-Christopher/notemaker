import { Link } from "react-router-dom";

const NotFoundPage = () => {
  return (
    <div className="grid h-screen place-content-center bg-white px-4">
      <div className="text-center space-y-4">
        <h1 className="text-9xl font-black text-gray-200">404</h1>

        <p className="text-2xl font-bold tracking-tight text-gray-900 sm:text-4xl">
          Uh-oh!
        </p>

        <p className="my-4 text-gray-500">We can't find that page.</p>

        <div className="text-center my-8">
          <Link
            to="/"
            className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-md"
          >
            Go Back Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default NotFoundPage;