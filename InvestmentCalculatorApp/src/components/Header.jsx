import headerImg from '../assets/header-img.png'

export default function Header() {
  return (
    <header className="text-center my-12 mx-auto ">
      <img 
        src={headerImg} 
        alt="Investment-Calculator" 
        className="w-20 h-20 object-contain bg-transparent mx-auto"
      />
      <h1 className="text-4xl mt-4">Investment Calculator</h1>
    </header>
  );
}