import { useHelpers } from "@/app/hooks/useHelpers";
import { Status, StatusColors } from "@/app/utils/constants";
import { Circle } from "@mui/icons-material";
import { Chip } from "@mui/material";
import Link from "next/link";
import { useParams } from "next/navigation";
import React from "react";

const MultiOrderTabs = ({
  data,
}: {
  data?: { id: string; status: keyof typeof Status }[];
}) => {
  const params = useParams();
  const { getOrderRedirectPath } = useHelpers();
  if (!data?.length) return null;
  return (
    <div className="flex flex-wrap gap-4 px-6 my-4">
      {/* <Tabs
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
      </Tabs> */}
      {data?.map((order, index) => (
        <Link
          key={order.id}
          href={getOrderRedirectPath(order.id, order.status)}
        >
          <Chip
            sx={{
              borderRadius: 2,
              boxShadow:
                order.id === params.id ? "0px 4px 4px 0px #00000040" : "none",
              backgroundColor: "#EAEDE35E",
            }}
            label={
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
        </Link>
      ))}
    </div>
  );
};

export default MultiOrderTabs;
