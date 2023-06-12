import React, { useEffect, useState } from 'react';
import { MemberResponse } from '@samudai_xyz/gateway-consumer-types';
import clsx from 'clsx';
import { changeProfilePicture } from 'store/features/common/slice';
import {
    useLazyCheckUserNameQuery,
    useUpdateProfilePicMutation,
    useUploadProfilePicMutation,
} from 'store/services/Login/login';
import { member } from 'store/services/userProfile/model';
import {
    useGetMemberByIdMutation,
    useUpdateMemberMutation,
} from 'store/services/userProfile/userProfile';
import { useTypedDispatch } from 'hooks/useStore';
import EditProfileSkills from 'components/@pages/profile/popups/EditProfileSkills';
import PorfolioLinks, { FormDataLinksType } from 'components/@pages/profile/popups/PorfolioLinks';
import ProfilePicture from 'components/@pages/profile/popups/ProfilePicture';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';
import { toast } from 'utils/toast';
import { ISkill } from 'utils/types/User';
import { getMemberId } from 'utils/utils';
import styles from 'styles/pages/settings-profile.module.scss';

interface ProfileProps {}

interface FormDataType {
    name: string;
    username: string;
    links: FormDataLinksType;
    skills: string[];
    avatar: File | null;
    NFT: string | null;
}

const getDefaultLinks = () => ({
    twitter: '',
    behance: '',
    dribbble: '',
    mirror: '',
    fiverr: '',
    linkedIn: '',
    github: '',
});

const Profile: React.FC<ProfileProps> = (props) => {
    const memberId = getMemberId();
    const [getMemberDetails, { data: memberData }] = useGetMemberByIdMutation({
        fixedCacheKey: memberId,
    });
    const [memberUpdate] = useUpdateMemberMutation();
    const [checkUserName] = useLazyCheckUserNameQuery();
    const [isValid, setIsValid] = useState<boolean>(true);
    const [load, setLoad] = useState<boolean>(true);
    const [defaultUserName, setDefaultUserName] = useState<string>('');
    const [picUrl, setPicUrl] = useState<string>('');
    const [data, setData] = useState<MemberResponse>();
    const [uploadProfilePic] = useUpdateProfilePicMutation();
    const dispatch = useTypedDispatch();

    const [userLinks, setUserLinks] = useState(getDefaultLinks());
    const [subDomain, setSubDomain] = useState<string>('');

    interface IData {
        id: number;
        img: string;
    }

    const order = {
        behance: {
            placeholder: 'https://www.behance.net/username',
            checkValue: 'https://www.behance.net/',
        },
        twitter: {
            placeholder: 'https://twitter.com/username',
            checkValue: 'https://twitter.com/',
        },
        dribbble: {
            placeholder: 'https://dribbble.com/username',
            checkValue: 'https://dribbble.com/',
        },
        fiverr: {
            placeholder: 'https://fiverr.com/username',
            checkValue: 'https://fiverr.com/',
        },
        github: {
            placeholder: 'https://github.com/username',
            checkValue: 'https://github.com/',
        },
        linkedIn: {
            placeholder: 'https://linkedin.com/username',
            checkValue: 'https://linkedin.com/',
        },
        mirror: {
            placeholder: 'https://mirror.xyz/username',
            checkValue: 'https://mirror.xyz/',
        },
    };

    const [formData, setFormData] = useState<FormDataType>({
        NFT: null,
        name: '',
        username: '',
        skills: [],
        avatar: null,
        links: getDefaultLinks(),
    });

    const AfterFetch = (res: any) => {
        setData(res?.data?.member);
        setDefaultUserName(res.data?.member?.username || '');
        const socials = getDefaultLinks();
        res.data?.socials?.forEach(
            (val: any) => (socials[val.type as keyof FormDataLinksType] = val.url)
        );
        setSubDomain(res.data?.member?.subdomain || '');
        const data: FormDataType = {
            name: res.data?.member?.name || '',
            username: res.data?.member?.username || '',
            skills: res?.data?.member?.skills || [],
            avatar: null,
            NFT: null,
            links: socials,
        };
        setFormData(data);
        setUserLinks(socials);
    };

    useEffect(() => {
        const fun = async () => {
            try {
                if (memberData) {
                    AfterFetch(memberData);
                } else {
                    getMemberDetails({
                        member: { type: 'member_id', value: memberId },
                    })
                        .unwrap()
                        .then((res) => {
                            AfterFetch(res);
                        });
                }
            } catch (err: any) {
                toast('Failure', 5000, 'Something went wrong', err?.data?.message)();
            }
        };
        fun();
    }, []);

    const handleChange = (name: keyof Omit<FormDataType, 'links'>) => {
        return (e: React.ChangeEvent<HTMLInputElement>) => {
            if (name === 'username') {
                checkUserName(e.target.value.trim().toLowerCase())
                    .unwrap()
                    .then((res) => {
                        setFormData({ ...formData, [name]: e.target.value });
                        if (!res.data?.exist) setIsValid(true);
                        else if (defaultUserName === e.target.value.toLowerCase()) setIsValid(true);
                        else setIsValid(false);
                    });
            }

            setFormData({ ...formData, [name]: e.target.value });
        };
    };

    const handleSave = async () => {
        if (!formData.name.trim()) return toast('Failure', 5000, 'Name is required', '')();
        if (!!formData.name.trim()) {
            const regex = new RegExp('^(?=.{2,20}$)[a-zA-Z]+(?: [a-zA-Z]+)?$');
            // if (!regex.test(formData.name.trim().toLowerCase()))
            //Will allow all unicode values
            if (!formData.name.trim().normalize)
                return toast('Failure', 5000, 'Please Enter a Valid Name', '')();
        }
        if (!formData.username.trim()) return toast('Failure', 5000, 'Username is required', '')();
        const regex = new RegExp('^(?=[a-z0-9._]{3,18}$)(?!.*[_.]{2})[^_.].*[^_.]$');
        if (!regex.test(formData.username.trim().toLowerCase()))
            return toast('Failure', 5000, 'Please Enter a Valid Username', '')();

        try {
            setLoad(false);
            if (formData.avatar) {
                const member_id = getMemberId();
                let imageData = new FormData();
                imageData.append('file', formData.avatar!);
                imageData.append('memberId', member_id);
                imageData.append('typeOfProfilePicture', !!formData.NFT ? '1' : '0');
                imageData.append('nftProfilePicture', !!formData.NFT ? formData.NFT : '');
                uploadProfilePic(imageData)
                    .unwrap()
                    .then((res) => {
                        console.log(res);
                        setPicUrl(!!res?.data ? res?.data : picUrl);
                        dispatch(
                            changeProfilePicture({
                                profilePicture: !!res?.data ? res?.data : picUrl,
                            })
                        );
                    })
                    .catch((err) => {
                        setLoad(true);
                        toast('Failure', 5000, 'Profile Picture update failed', '')();
                    });
            }

            const payload = {
                member: {
                    member_id: getMemberId(),
                    username: formData.username.toLowerCase().trim(),
                    did: data?.did || '',
                    open_for_opportunity: data?.open_for_opportunity || false,
                    captain: data?.captain || false,
                    name: formData.name,
                    email: data?.email || '',
                    about: data?.about || '',
                    skills: data?.skills || [],
                    profile_picture: picUrl || data?.profile_picture || '',
                    ceramin_stream: data?.ceramic_stream || '',
                },
                socials: [
                    {
                        member_id: getMemberId(),
                        type: 'twitter',
                        url: formData.links.twitter,
                    },
                    {
                        member_id: getMemberId(),
                        type: 'behance',
                        url: formData.links.behance,
                    },
                    {
                        member_id: getMemberId(),
                        type: 'dribbble',
                        url: formData.links.dribbble,
                    },
                    {
                        member_id: getMemberId(),
                        type: 'mirror',
                        url: formData.links.mirror,
                    },
                    {
                        member_id: getMemberId(),
                        type: 'linkedIn',
                        url: formData.links.linkedIn!,
                    },
                    {
                        member_id: getMemberId(),
                        type: 'fiverr',
                        url: formData.links.fiverr!,
                    },
                    {
                        member_id: getMemberId(),
                        type: 'github',
                        url: formData.links.github!,
                    },
                ],
            };

            const res = await memberUpdate(payload).unwrap();
            setLoad(true);
            getMemberDetails({
                member: { type: 'member_id', value: memberId },
            }).unwrap();
            toast('Success', 5000, 'Updated Successfuly', '')();
        } catch (err: any) {
            setLoad(true);
            toast('Failure', 5000, 'Something went wrong', err?.data?.message)();
        }
    };

    const handleLinks = (name: keyof FormDataLinksType) => {
        return (value: string) => {
            setFormData({ ...formData, links: { ...formData.links, [name]: value } });
        };
    };

    const handleAddSkill = (skill: string) => {
        setFormData({ ...formData, skills: [...formData.skills, skill] });
    };

    const handleRemoveSkill = (skill: string) => {
        setFormData({
            ...formData,
            skills: formData.skills.filter((s) => s !== skill),
        });
    };

    const handleAvatar = (file: File) => {
        if (file!.size > 1000000) {
            toast('Failure', 5000, 'Please Select an Image less than 1MB', '')();
            return;
        }
        setFormData({ ...formData, avatar: file, NFT: null });
    };

    const handleNFT = (file: string) => {
        setPicUrl(file);
        setFormData({ ...formData, NFT: file, avatar: null });
    };

    return (
        <div
            className={styles.root}
            data-analytics-page="settings_contributor_profile"
            data-analytics-parent="profile_settings"
        >
            <ProfilePicture
                className={styles.avatar}
                avatar={formData.avatar || formData.NFT}
                onChange={handleAvatar}
                handleNFT={handleNFT}
            />
            <div className={styles.inputWrapper}>
                <h3 className={styles.inputTitle}>Name</h3>
                <Input
                    placeholder="Name"
                    value={formData.name}
                    onChange={handleChange('name')}
                    className={styles.input}
                    data-analytics-click="name_input"
                />
            </div>
            <div className={styles.inputWrapper}>
                <h3 className={styles.inputTitle}>Username</h3>
                <Input
                    placeholder="Username"
                    value={formData.username}
                    onChange={handleChange('username')}
                    className={styles.input}
                    error={!isValid && 'Please enter a different username'}
                    data-analytics-click="username_input"
                />
            </div>
            {subDomain && (
                <div className={styles.inputWrapper}>
                    <h3 className={styles.inputTitle}>Subdomain</h3>
                    <p className={styles.subdomain} style={{ color: '#b2ffc3' }}>
                        {subDomain}
                    </p>
                </div>
            )}
            <h3 className={clsx(styles.inputTitle, styles.inputTitleLinks)}>Portfolio links</h3>
            <PorfolioLinks
                className={styles.portfolioLinks}
                links={formData.links}
                filledLinks={userLinks}
                onChange={handleLinks}
            />
            {/* <EditProfileSkills
        className={styles.skills}
        skills={formData.skills}
        onAddSkill={handleAddSkill}
        onRemoveSkill={handleRemoveSkill}
      /> */}
            <Button
                color="green"
                className={styles.saveBtn}
                onClick={handleSave}
                data-analytics-click="save_button"
            >
                <span>Save</span>
            </Button>
        </div>
    );
};

export default Profile;
