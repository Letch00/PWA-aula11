import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Container, Row, Col, Button } from "reactstrap";
import styles from "./styles.module.scss";
import { CameraMedia } from "../../../CameraMedia";
import { usePostData } from "../../../AdminPage/hooks/usePostData";
import { useGetMember, GetMember} from "../../../../hooks/useGetMember";
import { getMember, createMember } from "../../../../services/api/member";
import { apiOrigin } from "../../../../services/api/config";

export interface MemberProps {
    user: {
        _id: string;
        role?: { scope: string[] };
    };
}

interface MemberForm {
    taxNumber: string;
}


export const Member = ({ user={ _id: "" } }: MemberProps) => {

    const photoOrigin = apiOrigin || "http://127.0.0.1:3000";
    const [showForm, setShowForm] = useState(false);
    const [imageSrc, setImageSrc] = useState(null);
    const { isLoading: isLoadingPost, addData } = usePostData((data:object) =>
        createMember(user?._id, data)
    )
    const { member } = useGetMember(getMember, user?._id);
    const { register, handleSubmit, reset } = useForm<MemberForm>();
    const isMember = user.role ? user.role.scope.includes("member") : false;
    const addMember = (data: MemberForm) => {
        const body = {
            ...data,
            base64image: imageSrc,
        };
        addData(body);
    };
    useEffect(() => {
        if (isMember) {
            // reset form with user data
            reset(member);
        }
    }, [member, isMember]);
    if (!showForm && !isMember) {
        return <Button className={styles.button} onClick={() =>
            setShowForm(!showForm)}>Be a Member</Button>;
    }
    return (
        <Container>
            <Row>
                <Col className={styles.column}>
                    <h3>Member Perfil</h3>
                    <div className={styles.container}>
                        {!isMember && (
                            <form className={styles.form} onSubmit={handleSubmit(addMember)}>
                                <div className={styles.field}>
                                    <label className={styles.label} htmlFor="taxNumber">
                                        Tax Number:
                                    </label>
                                    <input
                                        id="taxNumber"
                                        type="name"
                                        required
                                        {...register("taxNumber")}
                                    />
                                </div>
                                <CameraMedia setImage={setImageSrc} imageFile={imageSrc} />
                                <Row>
                                    <input className="submit" type="submit" />
                                </Row>
                            </form>
                        )}
                        {
                            isMember && (
                                <>
                                    <div className={styles.field}>
                                        <label className={styles.label} htmlFor="taxNumber">
                                            Tax Number:
                                        </label>
                                        <span>{member.taxNumber}</span>
                                    </div>
                                    <div className={styles.field}>
                                        <label className={styles.label} htmlFor="taxNumber">
                                            Photo:
                                        </label>
                                        <img alt="" src={`${photoOrigin}/${member.photo.replace(/^\/+/, "")}`} />
                                    </div>
                                </>
                            )}
                    </div>
                </Col>
            </Row>
        </Container>
    );
};
