"use client";

import Button from "../ui/Button";
import Card from "../ui/Card";

interface DeleteDialogProps {
  open: boolean;
  title?: string;
  message?: string;
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function DeleteDialog({
  open,
  title = "Delete Record",
  message = "Are you sure you want to delete this record?",
  loading = false,
  onConfirm,
  onCancel,
}: DeleteDialogProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">

      <div className="w-full max-w-md px-4">

        <Card>

          <div className="text-center">

            <div className="text-6xl mb-4">
              🗑️
            </div>

            <h2 className="text-2xl font-bold">
              {title}
            </h2>

            <p className="mt-3 text-gray-600">
              {message}
            </p>

            <div className="mt-8 flex justify-center gap-4">

              <Button
                variant="secondary"
                onClick={onCancel}
              >
                Cancel
              </Button>

              <Button
                variant="danger"
                loading={loading}
                onClick={onConfirm}
              >
                Delete
              </Button>

            </div>

          </div>

        </Card>

      </div>

    </div>
  );
}