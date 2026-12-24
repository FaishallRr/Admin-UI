import Card from "../Elements/Card";
import Icon from "../Elements/Icon";
import CompositionExample from "../Elements/CompositionExample";
import CircularProgress from "@mui/material/CircularProgress";

function CardGoal(props) {
  const { data } = props;
  const goal = data || {};
  const hasData = Object.keys(goal).length > 0;
  const chartMax = 20000;
  const target = Number(goal.target_amount) || 0;
  const present = Number(goal.present_amount) || 0;

  const chartData = (
    <div className="p-2">
      <div className="flex justify-between items-center">
        <div className="flex">
          <span className="text-2xl font-bold me-4">${goal.target_amount}</span>
          <div className="p-2 bg-gray-05 text-gray-01 rounded-md box-border">
            <Icon.Edit size={16} />
          </div>
        </div>
        <div>Nov, 2023</div>
      </div>
      <div className="border-b-2 border-gray-05 my-4"></div>
      <div className="flex justify-between">
        <div>
          <div className="flex mt-3 mb-10 text-gray-01">
            <Icon.Award />
            <div className="ms-2">
              <div>Target Achieved</div>
              <div className="font-bold text-xl text-black">
                ${goal.present_amount}
              </div>
            </div>
          </div>
          <div className="flex text-gray-01">
            <Icon.Target />
            <div className="ms-2">
              <div>This Month Target</div>
              <div className="font-bold text-xl text-black">
                ${goal.target_amount}
              </div>
            </div>
          </div>
        </div>
        <div className="ms-4 text-center">
          Chart
          <CompositionExample data={present} valueMin={0} valueMax={chartMax} />
          <div className="flex justify-between">
            <span className="text-gray-03">$0</span>
            <span className="font-bold text-2xl">{target}K</span>
            <span className="text-gray-03">$20K</span>
          </div>
          <div className="mt-2">Target vs Achievement</div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <Card
        title="Goals"
        desc={
          hasData ? (
            chartData
          ) : (
            <div className="flex flex-col justify-center items-center h-full text-primary">
              <CircularProgress color="inherit" size={50} enableTrackSlot />
              Loading Data
            </div>
          )
        }
      />
    </>
  );
}

export default CardGoal;
