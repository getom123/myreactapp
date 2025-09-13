function Event() {
  const myCar = [
    { brand: "Ford", model: "Mustang", year: 1964 },
    { brand: "BMW", model: "X3", year: 2016 },
    { brand: "Fiat", model: "500", year: 2010 },
  ];
  return (
    <>
      <ul>
        {myCar.map((car, index) => (
          <li key={index} onClick={() => alert(index)}>
            {car.brand}
          </li>
        ))}
      </ul>
    </>
  );
}

export default Event;
