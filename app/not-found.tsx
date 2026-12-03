import { Button } from "@/components/ui/button";
import Link from "next/link";
import { RiEmotionUnhappyFill } from "react-icons/ri";

const NotFoundPage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen ">
      <>
        <RiEmotionUnhappyFill className="text-[5rem]" />
        <div className="p-6 w-1/3 rounded-lg text-center space-y-5 ">
          <h1 className="text-3xl font-bold mb-4">Not Found</h1>
          <p className="text-destructive">Could not find request page</p>
          <Button asChild variant="secondary" className="px-8 py-3">
            <Link href={"/"} className="text-md font-semibold">
              Back to Home Page
            </Link>
          </Button>
        </div>
      </>
    </div>
  );
};

export default NotFoundPage;
