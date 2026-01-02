import baseStyles from "../../css/baseStyles.module.css";

export const ErrorBox = ({ messages }) => {
  let arr = [];
  if (!Array.isArray(messages)) {
    arr = Array.from(messages);
    console.log(arr);
  } else {
    arr = [...messages];
  }

  return (
    <section className={baseStyles.errorBox}>
      {arr.map((msg, i) => (
        <p key={i} className={baseStyles.errorMsg}>
          {msg[0]}: {msg[1]}
        </p>
      ))}
    </section>
  );
};
