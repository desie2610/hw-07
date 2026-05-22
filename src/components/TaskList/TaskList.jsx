import React, { Component } from "react";
import styled from "styled-components";

const Container = styled.div`
  width: 400px;
  margin: 50px auto;
  background: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  font-family: Arial, sans-serif;
`;

const Title = styled.h1`
  text-align: center;
  margin-bottom: 20px;
  color: #333;
`;

const InputWrapper = styled.div`
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
`;

const Input = styled.input`
  flex: 1;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 6px;
  outline: none;
`;

const AddButton = styled.button`
  background-color: #4caf50;
  color: white;
  border: none;
  padding: 10px 14px;
  border-radius: 6px;
  cursor: pointer;
  transition: 0.3s;

  &:hover {
    background-color: #388e3c;
  }
`;

const TaskUl = styled.ul`
  list-style: none;
  padding: 0;
`;

const TaskItem = styled.li`
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #f9f9f9;
  padding: 12px;
  margin-bottom: 10px;
  border-radius: 8px;
`;

const DeleteButton = styled.button`
  background-color: crimson;
  color: white;
  border: none;
  padding: 8px 12px;
  border-radius: 6px;
  cursor: pointer;
  transition: 0.3s;

  &:hover {
    background-color: darkred;
  }
`;

class TaskList extends Component {
  state = {
    tasks: [
      { id: 1, text: "Вивчити React" },
      { id: 2, text: "Зробити домашнє завдання" },
      { id: 3, text: "Пограти в ігри" },
    ],
    inputValue: "",
  };

  handleChange = (e) => {
    this.setState({
      inputValue: e.target.value,
    });
  };

  addTask = () => {
    const { inputValue, tasks } = this.state;

    if (inputValue.trim() === "") return;

    const newTask = {
      id: Date.now(),
      text: inputValue,
    };

    this.setState({
      tasks: [...tasks, newTask],
      inputValue: "",
    });
  };

  deleteTask = (id) => {
    this.setState({
      tasks: this.state.tasks.filter((task) => task.id !== id),
    });
  };

  render() {
    return (
      <Container>
        <Title>Список завдань</Title>

        <InputWrapper>
          <Input
            type="text"
            placeholder="Введіть завдання..."
            value={this.state.inputValue}
            onChange={this.handleChange}
          />

          <AddButton onClick={this.addTask}>
            Додати
          </AddButton>
        </InputWrapper>

        <TaskUl>
          {this.state.tasks.map((task) => (
            <TaskItem key={task.id}>
              <span>{task.text}</span>

              <DeleteButton onClick={() => this.deleteTask(task.id)}>
                Видалити
              </DeleteButton>
            </TaskItem>
          ))}
        </TaskUl>
      </Container>
    );
  }
}

export default TaskList;