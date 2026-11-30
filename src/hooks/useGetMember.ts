import { useCallback, useEffect, useState } from "react";


export interface GetMemberProps {
    userId: Number;
}


export const useGetMember = (
    service: (userId: string) => Promise<Member>,
    userId: string
    ): GetMember => {
    const [isError, setError] = useState(false);
    const [isLoading, setLoading] = useState(false);
    const [member, setMember] = useState({
        data: {},
    });

    const fetchingData = useCallback(() => {
        if (userId) {
            setLoading(true);

            service(userId)
                .then((response) => setMember(response))
                .catch((error) => {
                    setError(error)
                })
                .finally(() => {
                    setLoading(false);
                });
        }
    }, [service, userId]);

    useEffect(() => {
        fetchingData();
    }, [fetchingData]);

    return {
        member,
        isError,
        isLoading,
        load: fetchingData,
    };
};
