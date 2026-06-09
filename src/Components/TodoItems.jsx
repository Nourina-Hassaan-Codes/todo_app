
import React from 'react';
import tick_icon from '../assets/tick_icon.png';
import un_checked from '../assets/un_checked.png';
import delete_icon from '../assets/delete_icon.png';

const TodoItems = ({ text, id, isComplete, deleteTodo, toggle }) => {
  return (
    <div className='flex items-center my-3 gap-2'>
      <div
        onClick={() => toggle(id)}
        className='flex flex-1 items-center cursor-pointer'
      >
        <img
          className="w-7"
          src={isComplete ? tick_icon : un_checked}
          alt=""
        />
        <p className={`text-slate-400 ml-4 text-[17px] decoration-slate-500 ${isComplete ? "line-through" : ""}`}>{text}</p>
      </div>

      <img
        onClick={() => deleteTodo(id)}
        className="w-3.5 h-3.5 cursor-pointer"
        src={delete_icon}
        alt=""
      />
    </div>
  );
};

export default TodoItems;
