const xxx = async () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("123");
    }, 1000);
  });
};
const fn2 = async () => {
  console.log("1");
  await xxx();
  console.log("2");
};
const fn3 = () => {
  console.log("3");
};
const fn1 = () => {
  fn2();
  fn3();
};

export { fn1 };
