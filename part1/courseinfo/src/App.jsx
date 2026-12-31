const Header = (props) => {
  return <h1>{props.courseName}</h1>
}

const Part = (props) => <p>{props.part} {props.exer}</p>;

const Content = (props) => (
  <>
    <Part part={props.part1} exer={props.exer1} />
    <Part part={props.part2} exer={props.exer2} />
    <Part part={props.part3} exer={props.exer3} />
  </>
);

const Total = (props) => {
  return <p>Number of exercises {props.total}</p>
}

const App = () => {
  const course = 'Half Stack application development'
  const part1 = 'Fundamentals of React'
  const exercises1 = 10
  const part2 = 'Using props to pass data'
  const exercises2 = 7
  const part3 = 'State of a component'
  const exercises3 = 14

  return (
    <div>
      <Header courseName={course} />
      <Content 
      part1={part1} exer1={exercises1}
      part2={part1} exer2={exercises1}
      part3={part1} exer3={exercises1}
      />
      <Total total={exercises1 + exercises2 + exercises3}/>
    </div>
  )
}


export default App