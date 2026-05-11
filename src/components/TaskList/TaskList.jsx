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
  static tasks = [
    { id: 1, text: "Вивчити React" },
    { id: 2, text: "Зробити домашнє завдання" },
    { id: 3, text: "Пограти в Ігри" },
  ];

  deleteTask = (id) => {
    TaskList.tasks = TaskList.tasks.filter((task) => task.id !== id);

    this.forceUpdate();
  };

  render() {
    return (
      <Container>
        <Title>Список завдань</Title>

        <TaskUl>
          {TaskList.tasks.map((task) => (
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