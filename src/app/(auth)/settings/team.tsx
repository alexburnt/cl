import React, { ChangeEvent, useEffect, useState } from "react";
import {
  Stack,
  Typography,
  Box,
  Divider,
  Select,
  MenuItem,
  TextField,
  Skeleton,
  SelectChangeEvent,
} from "@mui/material";
import { Button } from "@nextui-org/button";
import {
  useAddUser,
  useAllUsers,
  useDeleteUser,
  useUpdateUserRole,
} from "@/app/api";
import { ROLES, UserDetails } from "@/app/types";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { ModalDialog } from "@/components/Modals/ModalDialog";
import {
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  useDisclosure,
} from "@nextui-org/modal";
import { memberAccess } from "@/app/utils/constants";

type NewUser = Omit<UserDetails, "full_name" | "id">;

const TeamMember = ({
  id,
  full_name,
  email,
  user_role,
  onChange,
}: UserDetails & {
  onChange: (value: ROLES) => void;
}) => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [isHovered, setIsHovered] = useState(false);
  const { mutate: deleteUser, isPending: deletingUser } = useDeleteUser();

  const onDelete = () => {
    deleteUser(id, {
      onSuccess: ({ display_message }) => {
        toast.success(display_message);
      },
      onError: (error) => {
        console.error(error);
        toast.error((error as any).display_message);
      },
      onSettled() {
        onClose();
      },
    });
  };

  return (
    <>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          my: 2,
          position: "relative",
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <motion.div
          style={{ overflow: "hidden" }}
          initial={{ x: -10, width: 0 }}
          animate={{
            x: isHovered ? 0 : -10,
            width: isHovered ? "auto" : 0,
          }}
          transition={{ duration: 0.3 }}
        >
          <Button
            size="sm"
            radius="full"
            className="border p-1 bg-transparent mr-2"
            onClick={() => onOpen()}
            isIconOnly
          >
            <Box
              component="img"
              src="/icons/trash.png"
              sx={{ width: 18, height: 18, objectFit: "contain" }}
            />
          </Button>
        </motion.div>
        <Stack flex={1}>
          <Typography variant="subtitle1" fontWeight={600}>
            {full_name}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {email}
          </Typography>
        </Stack>
        <Box>
          <Select
            value={user_role}
            variant="outlined"
            size="small"
            sx={{
              minWidth: 0,
              textAlign: "right",
              color: "text.secondary",
              fontSize: 14,
              "&:before": { borderBottom: "none" },
              "&:after": { borderBottom: "none" },
              "&:hover:not(.Mui-disabled):before": { borderBottom: "none" },
            }}
            MenuProps={{
              PopoverClasses: {
                paper: "!rounded-lg",
              },
              anchorOrigin: {
                horizontal: "left",
                vertical: "bottom",
              },
              MenuListProps: {
                sx: { p: 1 },
              },
            }}
            renderValue={(value) =>
              value?.slice(0, 1) + value?.slice(1).toLocaleLowerCase()
            }
            onChange={(e: SelectChangeEvent<string>) =>
              onChange(e.target.value as ROLES)
            }
          >
            {memberAccess.map(({ role, description, label }, index) => (
              <MenuItem
                value={role}
                key={role}
                sx={{ borderRadius: 2, mt: index !== 0 ? 0.5 : 0 }}
              >
                <Box
                  className="min-w-40"
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    width: "100%",
                    gap: 1,
                  }}
                >
                  <Typography variant="body2">{label}</Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: "text.secondary", fontStyle: "italic" }}
                  >
                    {description}
                  </Typography>
                </Box>
              </MenuItem>
            ))}
          </Select>
        </Box>
      </Box>
      {/* Delete Confirmation Modal */}
      <ModalDialog open={isOpen} onClose={onClose} isDismissable={true}>
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex items-center gap-1">
                Delete Confirmation
              </ModalHeader>
              <ModalBody>
                <Typography>
                  Are you sure you want to delete {full_name}?
                </Typography>
              </ModalBody>
              <ModalFooter className="pt-0 gap-2">
                <Button
                  variant="bordered"
                  className="bg-transparent"
                  onPress={onClose}
                >
                  Cancel
                </Button>
                <Button
                  className="bg-red-400 text-white"
                  onPress={onDelete}
                  isLoading={deletingUser}
                >
                  {deletingUser ? "Deleting..." : "Yes, Delete"}
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </ModalDialog>
    </>
  );
};

const Team = () => {
  const [isInviting, setIsInviting] = useState(false);
  const [isChanging, setIsChanging] = useState(false);
  const [newMember, setNewMember] = useState<NewUser>({
    first_name: "",
    last_name: "",
    email: "",
    user_role: "ADMIN",
  });
  const [editedMember, setEditedMember] = useState<UserDetails | null>(null);

  const { data: users, isLoading: usersLoading } = useAllUsers();
  const { mutate: updateRole, isPending: updatingRole } = useUpdateUserRole();
  const { mutate: addNewMember, isPending: addingMember } = useAddUser();

  const handleAddNewMember = () => {
    if (!newMember.first_name || !newMember.last_name || !newMember.email) {
      toast.error("Please fill in all the required fields.");
      return;
    }
    addNewMember(newMember, {
      onSuccess: ({ display_message }) => {
        toast.success(display_message);
        setNewMember({
          first_name: "",
          last_name: "",
          email: "",
          user_role: "ADMIN",
        });
        setIsInviting(false);
      },
      onError: (error) => {
        console.error("Failed to add new member", error);
        toast.error((error as any)?.display_message);
      },
    });
  };

  const handleRoleUpdate = () => {
    if (editedMember) {
      updateRole(
        { userId: editedMember.id, user_role: editedMember.user_role },
        {
          onSuccess: ({ display_message }) => {
            toast.success(display_message);
          },
          onError: (error) => {
            console.error("Failed to update role", error);
            toast.error((error as any)?.display_message);
          },
        }
      );
      setIsChanging(false);
    }
  };
  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setNewMember((prev) => ({ ...prev, [name]: value }));
  };
  const handleRoleChange = (event: SelectChangeEvent<string>) => {
    const { value } = event.target;
    setNewMember((prev) => ({ ...prev, user_role: value as ROLES }));
  };
  const handleEdit = (member: UserDetails) => {
    setIsChanging(true);
    setEditedMember(member);
  };
  const isDisabled = users?.data?.length === 0 || !isChanging;

  useEffect(() => {
    setIsChanging(false);
  }, [users?.data, isInviting]);
  if (isInviting) {
    return (
      <Stack gap={2}>
        <Typography variant="h6" sx={{ mb: 2 }}>
          Invite new member
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
          <Typography sx={{ minWidth: 120, fontWeight: 600 }}>
            First Name
          </Typography>
          <TextField
            sx={{ minWidth: 300, fontSize: 14 }}
            name="first_name"
            value={newMember.first_name}
            onChange={handleInputChange}
            size="small"
          />
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
          <Typography sx={{ minWidth: 120, fontWeight: 600 }}>
            Last Name
          </Typography>
          <TextField
            sx={{ minWidth: 300, fontSize: 14 }}
            name="last_name"
            value={newMember.last_name}
            onChange={handleInputChange}
            size="small"
          />
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
          <Typography sx={{ minWidth: 120, fontWeight: 600 }}>Email</Typography>
          <TextField
            sx={{ minWidth: 300, fontSize: 14 }}
            name="email"
            type="email"
            value={newMember.email}
            onChange={handleInputChange}
            size="small"
          />
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
          <Typography sx={{ minWidth: 120, fontWeight: 600 }}>
            Access
          </Typography>
          <Select
            sx={{ minWidth: 300, fontSize: 14 }}
            name="user_role"
            value={newMember.user_role}
            onChange={handleRoleChange}
            size="small"
            renderValue={(value) => value}
          >
            {memberAccess.map(({ role, description, label }) => (
              <MenuItem value={role} key={role}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    width: "100%",
                  }}
                >
                  <Typography>{label}</Typography>
                  <Typography
                    sx={{ color: "text.secondary", fontStyle: "italic" }}
                  >
                    {description}
                  </Typography>
                </Box>
              </MenuItem>
            ))}
          </Select>
        </Box>
        <Divider />
        <Stack direction="row" justifyContent="flex-end" gap={1} sx={{ mt: 2 }}>
          <Button
            style={{ width: 100 }}
            variant="bordered"
            onPress={() => setIsInviting(false)}
          >
            Cancel
          </Button>
          <Button
            style={{ width: 100 }}
            className="bg-primary-dark text-white disabled:opacity-20 disabled:hover:opacity-20"
            onPress={handleAddNewMember}
            isLoading={addingMember}
            isDisabled={
              !newMember.first_name || !newMember.last_name || !newMember.email
            }
          >
            {addingMember ? "Saving..." : "Save"}
          </Button>
        </Stack>
      </Stack>
    );
  }

  return (
    <Stack width={"100%"} gap={2}>
      <Typography variant="h6">Team</Typography>
      <Box>
        {usersLoading ? (
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              my: 2,
            }}
          >
            <Stack>
              <Skeleton variant="text" width={150} />
              <Skeleton variant="text" width={200} />
            </Stack>
            <Skeleton variant="text" width={100} />
          </Box>
        ) : (
          <>
            {users?.data?.map((member, index) => (
              <React.Fragment key={member.email}>
                <TeamMember
                  {...(editedMember && editedMember.id === member.id
                    ? editedMember
                    : member)}
                  onChange={(value: ROLES) =>
                    handleEdit({ ...member, user_role: value })
                  }
                />
                {index < users?.data?.length - 1 && <Divider />}
              </React.Fragment>
            ))}
          </>
        )}

        <Divider />
      </Box>
      <Stack direction="row" justifyContent="space-between" sx={{ mt: 2 }}>
        <Button
          style={{ width: 140 }}
          variant="bordered"
          onPress={() => setIsInviting(true)}
        >
          Add new member
        </Button>
        <Button
          style={{ width: 140 }}
          className="bg-primary-dark text-white disabled:opacity-20 disabled:hover:opacity-20"
          onPress={handleRoleUpdate}
          isLoading={updatingRole}
          isDisabled={isDisabled}
        >
          {updatingRole ? "Saving..." : "Save changes"}
        </Button>
      </Stack>
    </Stack>
  );
};

export default Team;
