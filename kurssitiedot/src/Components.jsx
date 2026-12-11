const Header = (props) => {
  return (
    <h1>
      {props.course.name}
    </h1>
  )
}

const Part = (props) => {
  return (
    <p>
      {props.part} {props.exercises}
    </p>
  )
}

const Content = (props) => {
  return (
    <div>
      {props.parts.map(part => (
        <Part key={part.id} part={part.name} exercises={part.exercises} />
      ))}
    </div>
  )
}

const Total = (props) => {
  return (
    <p>
      Total of exercises {
      props.parts.reduce((sum, part) => {
        return sum += part.exercises
      }, 0)
    }
    </p>
  )
}

const Course = (props) => {
  return (
    <>
    <div>
      <h1>{props.course.name}</h1>
    </div>
    <Content parts={props.course.parts} />
    <Total parts={props.course.parts} />
    </>
  )
  
}

export default Course