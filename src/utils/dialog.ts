// "use client";

// import { useState } from "react";
// import ConfirmDialog from "../components/ui/dialog_widget";

// interface CustomDialogProps {
//   title: string;
//   description: string;
// }

// export const useCustomDialog = ({
//   title,
//   description,
// }: CustomDialogProps) => {
//   const [promise, setPromise] = useState<{
//     resolve: (value: boolean) => void;
//   } | null>(null);

//   const confirm = (): Promise<boolean> => {
//     return new Promise((resolve) => {
//       setPromise({ resolve });
//     });
//   };

//   const handleConfirm = () => {
//     promise?.resolve(true);
//     setPromise(null);
//   };

//   const handleCancel = () => {
//     promise?.resolve(false);
//     setPromise(null);
//   };

//   const ConfirmDialogComponent = () => (
//     <ConfirmDialog
//       title={title}
//       description={description}
//       open={promise !== null}
//       onConfirm={handleConfirm}
//       onCancel={handleCancel}
//     />
//   );

//   return [confirm, ConfirmDialogComponent] as const;
// };