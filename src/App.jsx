import { useState , useEffect } from "react";

function App() {
  const [theme,SetTheme] = useState(1);
  
  useEffect(()=>{
    document.body.className = "";
    document.body.classList.add(`theme-${theme}`)
  },[theme])
  
  const handleThemeSwitch = () => {
    SetTheme((prev) => prev === 3 ? 1 : prev + 1);
  };
  
  const [current,SetCurrent] = useState("")
  const [previous,SetPrevious] = useState("")
  const [operator,SetOperetor] = useState(null)

  const handleNumberClick = (value) => {
    SetCurrent((c) => c + value.toString());
  };

  const handleDot = () => {
    SetCurrent((c) => c.includes(".") ? c : (c === "" ? "0." : c + "."))
  }

  const handleDeleted = () => {
    SetCurrent((c) => c.slice(0,-1));
  }

  const OnClear =() => {
    SetCurrent('');
    SetPrevious('');
    SetOperetor(null);
  };

  const operation = (op) => {
    if (current === "" && previous === "") return

    if (current !== '' && previous !== ""){
      let result = computeInstant(previous,current,operator)
      SetPrevious(result.toString());
      SetCurrent('');
      SetOperetor(op);
      return;
    }
    if (current === "" && previous !== ""){
      SetCurrent('');
      SetOperetor(op);
      return;
    }
    SetOperetor(op);
    SetPrevious(current);
    SetCurrent('');
  }
  
  const compute = () => {
    let num1 = parseFloat(previous);
    let num2 = parseFloat(current);
    if( isNaN(num1) || isNaN(num2) || operator === null) return;

    const result = (() => {
      switch (operator) {
        case "+": return num1 + num2;
        case "-": return num1 - num2;
        case "*": return num1 * num2;
        case "/": return num1 / num2;
        default: return;
      }
    })();

    SetCurrent(result.toString());
    SetPrevious("");
    SetOperetor(null);
  }

  const computeInstant = (num1, num2, op) => {
    num1 = parseFloat(num1);
    num2 = parseFloat(num2);

    switch (op) {
      case "+": return num1 + num2;
      case "-": return num1 - num2;
      case "*": return num1 * num2;
      case "/": return num1 / num2;
      default: return num2;
    }
  };

  useEffect(() => {
    const KeyEvent = (e) => {
      if(e.key === ".") handleDot();
      if (e.key === "Backspace") handleDeleted();
      if (e.key === "Escape") OnClear();
      if (e.key === "Enter" || e.key === "=") compute();
      if (["+","-","*","/"].includes(e.key)){operation(e.key)};
      if (!isNaN(e.key)) {handleNumberClick(e.key)};
      // theme switch
      if (e.key === "t" || e.key === " ") {handleThemeSwitch();}
    }

    window.addEventListener("keydown", KeyEvent);
    return () => window.removeEventListener("keydown", KeyEvent);
  }, [current, previous, operator,theme]);


  return (
    <main className={`container theme-${theme}`}>

      <header className="header">
        <h1 className="title">calc</h1>

        <div className="theme">
          <p>THEME</p>

          <div className="theme-control">
            <div className="theme-numbers">
              <span>1</span>
              <span>2</span>
              <span>3</span>
            </div>

            <div className="slider" onClick={handleThemeSwitch}>
              <span className="btn-toggle"></span>
            </div>
          </div>
        </div>
      </header>

      <div className="calculator">
        <div className="output"><p>{current}</p></div>

        <div className="grid-btns">
          <button className="btn btn-7" onClick={() => handleNumberClick(7)}>7</button>
          <button className="btn btn-8" onClick={() => handleNumberClick(8)}>8</button>
          <button className="btn btn-9" onClick={() => handleNumberClick(9)}>9</button>
          <button className="btn btn-del" onClick={handleDeleted}>DEL</button>

          <button className="btn btn-4" onClick={() => handleNumberClick(4)}>4</button>
          <button className="btn btn-5" onClick={() => handleNumberClick(5)}>5</button>
          <button className="btn btn-6" onClick={() => handleNumberClick(6)}>6</button>
          <button className="btn btn-plus" onClick={()=> operation("+")}>+</button>

          <button className="btn btn-1" onClick={() => handleNumberClick(1)}>1</button>
          <button className="btn btn-2" onClick={() => handleNumberClick(2)}>2</button>
          <button className="btn btn-3" onClick={() => handleNumberClick(3)}>3</button>
          <button className="btn btn-minus" onClick={()=> operation("-")}>-</button>

          <button className="btn btn-dot" onClick={handleDot}>.</button>
          <button className="btn btn-0" onClick={() => handleNumberClick(0)}>0</button>
          <button className="btn btn-divide" onClick={()=> operation("/")}>/</button>
          <button className="btn btn-multiply" onClick={()=> operation("*")}>x</button>

          <button className="btn btn-reset" onClick={OnClear}>RESET</button>
          <button className="btn btn-equal" onClick={compute}>=</button>
        </div>
      </div>
    </main>
  );
}

export default App;

