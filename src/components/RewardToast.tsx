interface RewardToastProps {
  message: string;
}

const RewardToast = ({ message }: RewardToastProps) => {
  return (
    <div className="reward-toast">
      <span className="sparkle" aria-hidden>
        ✨
      </span>
      <p>{message}</p>
    </div>
  );
};

export default RewardToast;
