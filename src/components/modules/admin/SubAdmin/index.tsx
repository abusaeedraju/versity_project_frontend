"use client";
import { useState } from "react";
import { Modal, Form, Input, Button as AntButton } from "antd";
import {
  useCreateSubAdminMutation,
  useDeleteSubAdminMutation,
  useGetAllSubAdminsQuery,
} from "@/redux/features/admin/admin.api";
import React from "react";
import { handleAsyncWithToast } from "@/utils/handleAsyncWithToast";
import Swal from "sweetalert2";

const SubAdmin = () => {
  const {
    data: response,
    isLoading,
    isFetching,
  } = useGetAllSubAdminsQuery(undefined);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const subAdmins = response?.data || [];

  const [createSubAdmin] = useCreateSubAdminMutation();
  const [deleteSubAdmin] = useDeleteSubAdminMutation();

  const handleDeleteSubAdmin = async (id: string) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        const res = await handleAsyncWithToast(async () => {
          return deleteSubAdmin(id);
        }, "Deleting Sub Admin...");
        if (res?.data?.success) {
          Swal.fire("Deleted!", "Sub Admin has been deleted.", "success");
        }
      }
    });
  };

  return (
    <div className="flex flex-col gap-4 p-4">
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-semibold">Manage Sub Admin</h3>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2 rounded-lg bg-core-gradient text-white transition"
        >
          Create Sub Admin
        </button>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {isLoading || isFetching ? (
          <p>Loading...</p>
        ) : subAdmins.length === 0 ? (
          <p>No Sub Admins Found</p>
        ) : (
          subAdmins.map((admin: any) => (
            <div
              key={admin?.id}
              className="border rounded-xl p-4 shadow-sm flex flex-col gap-2"
            >
              <p className="font-medium">Email: {admin?.email}</p>
              <p className="text-sm text-gray-600">Name: {admin?.name}</p>

              <button onClick={() => handleDeleteSubAdmin(admin?.id)} className="mt-auto px-3 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition">
                Delete
              </button>
            </div>
          ))
        )}
      </div>

      {/* Modal */}
      <Modal
        title="Create Sub Admin"
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
      >
        <Form
          layout="vertical"
          onFinish={async (values) => {
            // Call the createSubAdmin mutation here
            const res = await handleAsyncWithToast(async () => {
              return createSubAdmin(values);
            }, "Creating Sub Admin...");
            if (res?.data?.success) {
              setIsModalOpen(false);
            }
          }}
        >
          <Form.Item
            label="Name"
            name="name"
            rules={[{ required: true, message: "Please enter name" }]}
          >
            <Input placeholder="Enter name" />
          </Form.Item>
          <Form.Item
            label="Email"
            name="email"
            rules={[{ required: true, message: "Please enter email" }]}
          >
            <Input placeholder="Enter email" />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: "Please enter password" }]}
          >
            <Input.Password placeholder="Enter password" />
          </Form.Item>

          <AntButton
            type="primary"
            htmlType="submit"
            block
            className="mt-2 !bg-core-gradient"
          >
            Submit
          </AntButton>
        </Form>
      </Modal>
    </div>
  );
};

export default SubAdmin;
