import React from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface SaveActionModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpdate: () => void;
  onSaveCopy: () => void;
}

export function SaveActionModal({
  open,
  onOpenChange,
  onUpdate,
  onSaveCopy,
}: SaveActionModalProps) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Save Design</AlertDialogTitle>
          <AlertDialogDescription>
            You are editing an existing design. Would you like to update the
            existing design or save this as a new copy?
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="flex-col sm:flex-row gap-2">
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={(e) => {
              e.preventDefault();
              onSaveCopy();
            }}
            className="bg-slate-900 hover:bg-slate-800"
          >
            Save as New Copy
          </AlertDialogAction>
          <AlertDialogAction
            onClick={(e) => {
              e.preventDefault();
              onUpdate();
            }}
            className="bg-indigo-600 hover:bg-indigo-700"
          >
            Update Design
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
