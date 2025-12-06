import cardImage from "@/public/images/img.jpeg"
import profileImage from "@/public/images/profile.jpeg"
import Card from "@/app/components/Card"

// ES6
const Home = () => {

  return (
    <div className="flex container mx-auto bg-sky-950 p-8 gap-4">
      {[cardImage, profileImage].map((item, index) => (
        <Card key={index} cardImage={item} />
      ))}
    </div>
  );
};

export default Home;
