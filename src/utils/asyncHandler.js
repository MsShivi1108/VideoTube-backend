const asyncHandler = (requestHandler) => {
  return (req, res, next) => {
    Promise.resolve(requestHandler(req, res, next)).catch((err) => next(err));
  };
};
export { asyncHandler };
// ------------OR -------------

// const asyncHandles = (fn)=>{async ()=>{ }} also be written as like this
// const asyncHandles = (fn) => async (req, res, next) => {
//   //"next" is used here to tell the code to pass it for next middleware
//   try {
//     await (req, res, next);
//   } catch (err) {
//     res.status(err.code || 500).json({
//       success: false,
//       message: err.message,
//     });
//   }
// };
