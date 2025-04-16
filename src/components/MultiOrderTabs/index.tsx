import { useHelpers } from "@/app/hooks/useHelpers";
import { Status, StatusColors } from "@/app/utils/constants";
import { Tab, Tabs } from "@heroui/tabs";
import { Circle } from "@mui/icons-material";
import { useParams, useRouter } from "next/navigation";
import React, { useState } from "react";

const MultiOrderTabs = ({
  data,
}: {
  data: { id: string; status: keyof typeof Status }[];
}) => {
  const router = useRouter();
  const params = useParams();
  const { getOrderRedirectPath } = useHelpers();
  const [option] = useState<string>(params.id as string);
  const handleOptionChange = (event: any) => {
    const value = data.find((v) => v.id === event);
    if (value) {
      router.push(getOrderRedirectPath(event, value.status));
    }
  };
  return (
    <div className="flex flex-wrap gap-4 px-6 my-4">
      <Tabs
        aria-label="Tabs"
        variant={"bordered"}
        classNames={{
          cursor: "bg-primary-light text-black",
          tabContent: "group-data-[selected=true]:text-black",
        }}
        selectedKey={option}
        onSelectionChange={handleOptionChange}
      >
        {data.map((order, index) => (
          <Tab
            key={order.id}
            value={order.id}
            title={
              <div className="flex items-center space-x-2">
                <Circle
                  sx={{
                    height: 12,
                    width: 12,
                    fill: StatusColors[order.status],
                  }}
                />
                <span>
                  Order {index + 1}/{data?.length}
                </span>
              </div>
            }
          />
        ))}
      </Tabs>
    </div>
  );
};

export default MultiOrderTabs;
