import React, { ChangeEvent, useEffect, useState } from "react";
import {
  Stack,
  Typography,
  Box,
  Divider,
  Select,
  MenuItem,
  TextField,
  SelectChangeEvent,
} from "@mui/material";
import { Button } from "@nextui-org/button";

interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: "Admin" | "Operator";
}

interface NewMember extends Partial<TeamMember> {
  firstName: string;
  lastName: string;
}

const memberAccess = [
  {
    role: "Admin",
    description: "Full access",
  },
  {
    role: "Operator",
    description: "Process orders",
  },
];

const TeamMember = ({
  id,
  name,
  email,
  role,
  onChange,
}: TeamMember & { onChange: (value: "Admin" | "Operator") => void }) => (
  <Box
    sx={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      my: 2,
    }}
  >
    <Stack>
      <Typography variant="subtitle1" fontWeight={600}>
        {name}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        {email}
      </Typography>
    </Stack>
    <Select
      value={role}
      variant="standard"
      sx={{
        minWidth: 180,
        textAlign: "right",
        color: "text.secondary",
        fontSize: 14,
        "&:before": { borderBottom: "none" },
        "&:after": { borderBottom: "none" },
        "&:hover:not(.Mui-disabled):before": { borderBottom: "none" },
      }}
      renderValue={(value) => value}
      onChange={(e: SelectChangeEvent<string>) =>
        onChange(e.target.value as "Admin" | "Operator")
      }
    >
      {memberAccess.map(({ role, description }) => (
        <MenuItem value={role} key={role}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              width: "100%",
              gap: 1,
            }}
          >
            <Typography variant="body2">{role}</Typography>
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
);

const Team = ({ members }: { members: TeamMember[] }) => {
  const [isInviting, setIsInviting] = useState(false);
  const [isChanging, setIsChanging] = useState(false);
  const [newMember, setNewMember] = useState<NewMember>({
    id: "",
    firstName: "",
    lastName: "",
    email: "",
    role: "Admin",
  });
  const [editedMember, setEditedMember] = useState<TeamMember | null>(null);

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setNewMember((prev) => ({ ...prev, [name]: value }));
  };
  const handleRoleChange = (event: SelectChangeEvent<string>) => {
    const { value } = event.target;
    setNewMember((prev) => ({ ...prev, role: value as "Admin" | "Operator" }));
  };
  const handleEdit = (member: TeamMember) => {
    setIsChanging(true);
    setEditedMember(member);
  };
  const handleSave = () => {
    if (editedMember) {
      // onSave(editedMember);
      setIsChanging(false);
    }
  };
  const handleAdd = () => {
    // onAdd(newMember);
    setNewMember({
      id: "",
      firstName: "",
      lastName: "",
      email: "",
      role: "Admin",
    });
    setIsInviting(false);
  };
  const isDisabled = members.length === 0 || !isChanging;

  useEffect(() => {
    setIsChanging(false);
  }, [members, isInviting]);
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
            sx={{ minWidth: 300 }}
            name="firstName"
            value={newMember.firstName}
            onChange={handleInputChange}
            size="small"
          />
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
          <Typography sx={{ minWidth: 120, fontWeight: 600 }}>
            Last Name
          </Typography>
          <TextField
            sx={{ minWidth: 300 }}
            name="lastName"
            value={newMember.lastName}
            onChange={handleInputChange}
            size="small"
          />
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
          <Typography sx={{ minWidth: 120, fontWeight: 600 }}>Email</Typography>
          <TextField
            sx={{ minWidth: 300 }}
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
            sx={{ minWidth: 300 }}
            name="role"
            value={newMember.role}
            onChange={handleRoleChange}
            size="small"
            renderValue={(value) => value}
          >
            {memberAccess.map(({ role, description }) => (
              <MenuItem value={role} key={role}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    width: "100%",
                  }}
                >
                  <Typography>{role}</Typography>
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
            color="primary"
            onPress={handleAdd}
            disabled={
              !newMember.firstName || !newMember.lastName || !newMember.email
            }
          >
            Save
          </Button>
        </Stack>
      </Stack>
    );
  }

  return (
    <Stack width={"100%"} gap={2}>
      <Typography variant="h6">Team</Typography>
      <Box>
        {members.map((member, index) => (
          <React.Fragment key={member.email}>
            <TeamMember
              {...(editedMember && editedMember.id === member.id
                ? editedMember
                : member)}
              onChange={(value: "Admin" | "Operator") =>
                handleEdit({ ...member, role: value })
              }
            />
            {index < members.length - 1 && <Divider />}
          </React.Fragment>
        ))}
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
          onPress={handleSave}
          disabled={isDisabled}
        >
          Save changes
        </Button>
      </Stack>
    </Stack>
  );
};

export default Team;
