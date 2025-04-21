import { useCallback, useMemo } from "react";
import { getDatabase, onValue, ref, runTransaction } from "firebase/database";
import { useAppContext } from "@/app/hooks/useAppContext";
import { useParams } from "next/navigation";

export const usePresence = ({
  tenantId,
  salesOrderId,
}: {
  tenantId: string;
  salesOrderId: string;
}) => {
  const [{ user }] = useAppContext();
  const database = getDatabase();
  const presenceRef = useMemo(() => {
    if (!!salesOrderId)
      return ref(database, `/${tenantId}/presence/${salesOrderId}`);
  }, [salesOrderId]);

  const addUserPresence = useCallback(() => {
    if (presenceRef)
      runTransaction(presenceRef, (currentData) => {
        const { tenants, ...value } = user;
        const isUserAvailable = currentData?.some(
          (data: { id: string }) => data.id === value.id
        );
        if (currentData === null) {
          return [value];
        } else if (!isUserAvailable) {
          return [...currentData, value];
        }
        return currentData;
      });
  }, [presenceRef]);

  const removeUserPresence = useCallback(() => {
    if (presenceRef)
      runTransaction(presenceRef, (currentData) => {
        const { tenants, ...value } = user;
        if (currentData === null) {
          return [];
        } else {
          return (
            currentData?.filter(
              (data: { id: string }) => data.id !== value.id
            ) || []
          );
        }
      });
  }, [presenceRef]);
  const getSnapshot = useCallback(
    (callback: any) => {
      if (presenceRef)
        return onValue(presenceRef, (snapshot) => {
          const users = snapshot.val();
          if (users) {
            callback(users);
          }
        });
    },
    [presenceRef]
  );

  return { presenceRef, addUserPresence, removeUserPresence, getSnapshot };
};
