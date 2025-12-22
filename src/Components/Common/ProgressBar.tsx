
interface ProgressBarProps {
  value: number;
  color: number;
}


const ProgressBar: React.FC<ProgressBarProps> = ({ value,color }) => {

    const getColor = (p: number) => {
        if(p === 1) return "#388f3d";//green
        if (p == 2) return "#fe9e00";//yello
        if (p === 3) return "#fe6160"; //red
        return "##f0f0f0"; //gray
      };

    return (
    <div className="progress-bar" style={{ backgroundColor:"#f0f0f0",height:"6px" ,borderRadius:"4px", width: "100%"}}>
     <div className="progress-bar-color" style={{ width: `${value}%`,
        backgroundColor:getColor(color),height:"6px"
    }}>

    </div>
    </div>
  );

}

export default ProgressBar;