import React from "react";
import { useDrag, useDrop } from "react-dnd";
import type { XYCoord } from "dnd-core";

const Box: React.FC<{ name: string; set: (data: any) => void }> = ({ name }) => {
  const [, drag] = useDrag(() => ({
    type: "box",
    item: { name }
    // end: (item, monitor) => {
    //   const dropResult = monitor.getDropResult<{ name: string }>();
    //   if (item && dropResult) {
    //     // alert(JSON.stringify(item));
    //     // set((data: any) => [...data, { ...item }]);
    //   }
    // }
  }));
  return <div ref={drag}>{name}</div>;
};

const BoxDustbin: React.FC<{ name: string; index: number; id: number }> = ({ name, index, id }) => {
  const ref = React.useRef<HTMLDivElement>(null);
  const [{ handlerId }, drop] = useDrop({
    accept: "boxD",
    collect(monitor) {
      return {
        handlerId: monitor.getHandlerId()
      };
    },
    hover(item: any, monitor) {
      if (!ref.current) {
        return;
      }
      const dragIndex = item.index;
      const hoverIndex = index;

      // Don't replace items with themselves
      if (dragIndex === hoverIndex) {
        return;
      }

      // Determine rectangle on screen
      const hoverBoundingRect = ref.current?.getBoundingClientRect();

      // Get vertical middle
      const hoverMiddleY = (hoverBoundingRect.bottom - hoverBoundingRect.top) / 2;

      // Determine mouse position
      const clientOffset = monitor.getClientOffset();

      // Get pixels to the top
      const hoverClientY = (clientOffset as XYCoord).y - hoverBoundingRect.top;

      // Only perform the move when the mouse has crossed half of the items height
      // When dragging downwards, only move when the cursor is below 50%
      // When dragging upwards, only move when the cursor is above 50%

      // Dragging downwards
      if (dragIndex < hoverIndex && hoverClientY < hoverMiddleY) {
        return;
      }

      // Dragging upwards
      if (dragIndex > hoverIndex && hoverClientY > hoverMiddleY) {
        return;
      }

      // Time to actually perform the action
      console.log(dragIndex, hoverIndex);

      // Note: we're mutating the monitor item here!
      // Generally it's better to avoid mutations,
      // but it's good here for the sake of performance
      // to avoid expensive index searches.
      item.index = hoverIndex;
    }
  });

  const [{ isDragging }, drag] = useDrag({
    type: "boxD",
    item: () => {
      return { id, index };
    },
    collect: (monitor: any) => ({
      isDragging: monitor.isDragging()
    })
  });

  const opacity = isDragging ? 0 : 1;
  drag(drop(ref));
  return (
    <div ref={ref} style={{ opacity }} data-handler-id={handlerId}>
      {name}
    </div>
  );
};

const Dustbin: React.FC<{ list: any; set: (data: any) => void }> = ({ list }) => {
  // const fan = (item: any) => {
  //   alert(JSON.stringify(item));
  // };

  // const [{ isOver }, drop] = useDrop(() => ({
  //   accept: "box",
  //   drop: (item) => fan(item),
  //   collect: (monitor) => ({
  //     isOver: monitor.isOver()
  //   })
  // }));

  return (
    <div style={{ border: "1px solid red", width: "200px", height: "400px" }}>
      {/* <div>{`${isOver}`}</div> */}
      {/* <div style={{ border: "1px solid red", height: "20px" }} ref={drop}></div> */}
      {list.map((item: any, i: any) => (
        <BoxDustbin key={i} index={i} name={item.name} id={item.id} />
        // <div key={i}>{item.name}</div>
      ))}
    </div>
  );
};

const Test = () => {
  const [state1] = React.useState([
    { name: "Display" },
    { name: "Operations" },
    { name: "DigitalBlock" }
  ]);

  const [state2, setState2] = React.useState([
    { id: 0, name: "Display" },
    { id: 1, name: "Operations" },
    { id: 3, name: "DigitalBlock" }
  ]);
  return (
    <>
      <div>
        {state1.map((item, i) => (
          <Box key={i} name={item.name} set={setState2} />
        ))}
      </div>
      <Dustbin list={state2} set={setState2} />
    </>
  );
};

export default Test;

// import React from "react";
// // import { useDrag } from "react-dnd";
// // // import CalculatorComponent from "../Calculator/Component";
// // import { CalculatorElement } from "../../../app/types";
// // // import { useAppDispatch } from "../../../app/hooks";
// // // import { setCanvas } from "../../../app/redux/slise/calculatorConstructorSlice";

// // import styles from "./Palette.module.scss";

// // interface Props {
// //   element: CalculatorElement;
// // }

// const WrapperElement: React.FC = () => {
//   return null;
//   //   // const dispatch = useAppDispatch();

//   //   const [, drag] = useDrag(() => ({
//   //     type: "element",
//   //     item: { element },
//   //     end: (item, monitor) => {
//   //       const dropResult = monitor.getDropResult<CalculatorElement>();
//   //       if (item && dropResult) {
//   //         alert(JSON.stringify(item.element));
//   //         // dispatch(setCanvas(item.element));
//   //       }
//   //     }
//   //   }));
//   //   return (
//   //     <div className={styles.wrapper} ref={drag}>
//   //       <CalculatorComponent name={element.type} shadow={true} />
//   //     </div>
//   //   );
// };

// export default WrapperElement;
