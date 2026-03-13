import { useEffect, useState, type FC } from "react";
import Container from "./Container";
import Button from "./Button";
import { Minus, Plus } from "lucide-react";

const CounterApp: FC = () => {
  const [count, setCount] = useState<number>(0);
  const [animating, setAnimating] = useState<boolean>(false);

  const handleIncrement = (): void => {
    setCount(count + 1);
    setAnimating(true);
  };

  const handleDecrement = (): void => {
    if (count > 0) {
      setCount(count - 1);
      setAnimating(true);
    }
  };

  useEffect(() => {
    if (!animating) return;

    const clearAnimating = setTimeout(() => setAnimating(false), 100);

    return () => clearTimeout(clearAnimating);
  }, [animating]);

  return (
    <Container className=" flex flex-col justify-center items-center min-h-screen gap-5 ">
      <h1
        className={`text-7xl font-bold duration-100 font-mono ${
          animating && "scale-90 translate-y-3"
        }`}
      >
        {count}
      </h1>
      <div className=" flex gap-5">
        <Button variant="solid" onClick={handleDecrement}>
          <Minus />
        </Button>
        <Button variant="solid" onClick={handleIncrement}>
          <Plus />
        </Button>
      </div>
    </Container>
  );
};

export default CounterApp;

// import { useState, type FC } from "react";
// import Container from "./Container";
// import Button from "./Button";

// const CounterApp: FC = () => {
//   const [count, setCount] = useState<number>(0);

//   const handleAdd = (): void => {
//     setCount(count + 1);
//   };

//   const handleMinus = (): void => {
//     if (count > 0) {
//       setCount(count - 1);
//     }
//   };
//   return (
//     <Container className=" flex flex-col justify-center items-center px-50 bg-gray-100 h-dvh pt-10">
//       <h1 className="text-5xl">{count}</h1>
//       <div className="felx gap-5">
//         <Button variant="solid" onClick={handleMinus}>
//           {"-"}
//         </Button>
//         <Button variant="solid" onClick={handleAdd}>
//           {"+"}
//         </Button>
//       </div>
//     </Container>
//   );
// };

// export default CounterApp;
