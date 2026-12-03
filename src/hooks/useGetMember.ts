import { useCallback, useEffect, useState } from "react";


export interface GetMemberProps {
    userId: Number;
}

export interface Member {               //SEM ISTO DA ERRO
    taxNumber: string;
    photo: string;
}

export interface GetMember {           //SEM ISTO DA ERRO
    member: Member;
    isError: boolean;
    isLoading: boolean;
    load: () => void;
}

export const useGetMember = (
    service: (userId: string) => Promise<Member>,
    userId: string
): GetMember => {
    const [isError, setError] = useState(false);
    const [isLoading, setLoading] = useState(false);
    const [member, setMember] = useState<Member>({
        taxNumber: "",
        photo: "",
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
