import React, { useEffect, useState } from 'react';
import PorfolioLinks, { FormDataLinksType } from 'components/@pages/profile/popups/PorfolioLinks';
import ProfilePicture from 'components/@pages/profile/popups/ProfilePicture';
import { SettingsPoc } from 'components/@pages/settings';
import MultiSelect from 'components/multi-select';
import { useObjectState } from 'hooks/use-object-state';
import TextArea from 'ui/@form/TextArea/TextArea';
import Switch from 'ui/Switch/Switch';
import { IMember } from 'utils/types/User';
import css from './profile.module.scss';
import { InputEditable } from 'ui/@form/input-editable';
import { useLazyGetDaoByDaoIdQuery, useUpdateDaoMutation, useUpdateDaoProfilePicMutation, useUpdateDaoProgressMutation } from 'store/services/Dao/dao';
import { useNavigate, useParams } from 'react-router-dom';
import Button from 'ui/@buttons/Button/Button';
import { toast } from 'utils/toast';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import { changeDaoProgress, selectAccessList, selectActiveDao, selectDaoProgress } from 'store/features/common/slice';
import { AccessEnums, ActivityEnums, DAO, DAOView } from '@samudai_xyz/gateway-consumer-types';

const getDefaultLinks = () => ({
    twitter: '',
    behance: '',
    dribbble: '',
    mirror: '',
    fiverr: '',
    linkedIn: '',
    github: '',
});

interface Inputs {
    bio: string;
    member_application: string;
    poc: IMember | null;
    open_to_collaborate: boolean;
    works: string[];
    links: FormDataLinksType;
    avatar: File | null;
    NFT: string | null;
    profile_picture: string;
}

const checkFields = [
    'profile_picture',
    'about',
    'join_dao_link',
    'poc_member_id',
    'tags'
] as const

function getValues<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
 
const Profile: React.FC = () => {
    const [state, setState] = useObjectState<Inputs>({
        bio: '',
        member_application: '',
        poc: null,
        open_to_collaborate: true,
        works: [],
        links: getDefaultLinks(),
        avatar: null,
        NFT: null,
        profile_picture: ''
    });
    const [picUrl, setPicUrl] = useState<string>('');

    const { daoid } = useParams();
    const access = useTypedSelector(selectAccessList)[daoid!] === AccessEnums.AccessType.MANAGE_DAO;
    const [getDaoDetails, {data: daoData}] = useLazyGetDaoByDaoIdQuery();
    const [updateDaoDetails] = useUpdateDaoMutation();
    const [uploadProfilePic] = useUpdateDaoProfilePicMutation();
    const [updateDaoProgress] = useUpdateDaoProgressMutation();
    const navigate = useNavigate();
    const dispatch = useTypedDispatch();
    const daoProgress = useTypedSelector(selectDaoProgress);
    const currentDaoId = useTypedSelector(selectActiveDao);
    
    useEffect(() => {
        if (!access && !!currentDaoId) {
            navigate(`${currentDaoId}/dashboard/1`)
        }
    }, [currentDaoId, access]);

    const handleAvatar = (file: File) => {
        if (file!.size > 1000000) {
            toast('Failure', 5000, 'Please Select an Image less than 1MB', '')();
            return;
        }
        setState({ avatar: file, NFT: null });
        let imageData = new FormData();
        imageData.append('file', file!);
        imageData.append('daoId', daoid!);
        imageData.append('typeOfProfilePicture', '0');
        imageData.append('nftProfilePicture', '0');
        uploadProfilePic(imageData)
            .unwrap()
            .then((res) => {
                setPicUrl(!!res?.profilePicture ? res?.profilePicture : picUrl);
            })
            .catch((err) => {
                toast('Failure', 5000, 'Profile Picture update failed', '')();
            });
    };

    const handleNFT = (file: string) => {
        setPicUrl(file);
        setState({ NFT: file, avatar: null });
    };

    const handleLinks = (name: keyof FormDataLinksType) => {
        return (value: string) => {
            setState({ ...state, links: { ...state.links, [name]: value } });
        };
    };

    const handleSubmit = async () => {
        const { roles, socials, onboarding, members_count, poc_member, created_at, updated_at, ...restDaoData } = daoData?.data?.dao!;
        try { 
            const payload = {
                daoProfile: {
                    ...restDaoData,
                    about: state.bio,
                    poc_member_id: state.poc?.member_id,
                    open_to_collaboration: state.open_to_collaborate,
                    tags: state.works,
                    join_dao_link: state.member_application,
                    profile_picture: picUrl || state.profile_picture,
                },
                socials: Object.keys(state.links).map((link) => (
                    {
                        dao_id: daoData?.data?.dao.dao_id,
                        type: link,
                        url: state.links[link as keyof FormDataLinksType]
                    }
                )),
            }
            await updateDaoDetails(payload)
                .unwrap()
                .then(() => {
                    toast('Success', 5000, 'Updated Successfuly', '')();
                    if (!daoProgress.complete_profile) {
                        let check = true;
                        let socialsCheck = false;
                        checkFields.forEach(item => {
                            if (!getValues(payload.daoProfile, item)) {
                                check = false;
                            }
                        })
                        payload.socials.forEach(item => {
                            if (item.url) {
                                socialsCheck = true;
                                return;
                            }
                        })
                        if (check && socialsCheck) {
                            updateDaoProgress({daoId: daoid!, itemId: ActivityEnums.DAOItems.COMPLETE_PROFILE})
                                .unwrap()
                                .then(() => {
                                    dispatch(changeDaoProgress({
                                        daoProgress: {...daoProgress, complete_profile: true}
                                    }))
                                })
                                .catch((err) => console.log(err))
                        }
                    }
                })
                .catch(() => {
                    toast('Failure', 5000, 'Failed to update DAO details', '')();
                });
        } catch (err: any) {
            toast('Failure', 5000, 'Something went wrong', err?.data?.message)();
        }
    }

    useEffect(() => {
        const dao = daoData?.data?.dao;
        const socials = getDefaultLinks();
        dao?.socials?.forEach(
            (val: any) => (socials[val.type as keyof FormDataLinksType] = val.url)
        );
        if (dao) {
            setState({
                bio: dao.about || '',
                poc: dao.poc_member || null,
                open_to_collaborate: dao.open_to_collaboration,
                works: dao.tags,
                links: socials,
                member_application: dao.join_dao_link || '',
            })   
        }
    }, [daoData])

    useEffect(() => {
        daoid && getDaoDetails(daoid);
    }, [daoid])

    return (
        <div className={css.root}>

            <div className={css.wrapper}>

                <div className={css.item}>
                    <ProfilePicture
                        title="Profile picture"
                        className={css.avatar}
                        avatar={state.avatar || state.NFT}
                        onChange={handleAvatar}
                        handleNFT={handleNFT}
                    />
                </div>

                <div className={css.item}>
                    <h3 className={css.title}>BIO</h3>
                    
                    <TextArea
                        placeholder="BIO"
                        value={state.bio}
                        onChange={ev => setState({ bio: ev.target.value })}
                        className={css.textarea}
                    />
                </div>

                <div className={css.item}>
                    <h3 className={css.title}>New Member Application Link</h3>

                    <InputEditable 
                        input={state.member_application}
                        onChange={member_application => setState({ member_application })}
                        placeholder="Add Link"
                    />
                </div>

                <div className={css.item}>
                    <PorfolioLinks
                        className={css.portfolioLinks}
                        links={state.links}
                        filledLinks={{} as any}
                        onChange={handleLinks}
                    />
                </div>

                <div className={css.item}>
                    <h3 className={css.title}>Select Point of Contact for DAOs</h3>

                    <SettingsPoc 
                        value={state.poc}
                        onChange={poc => setState({ poc })}
                        daoId={daoid}
                    />
                </div>

                <div className={css.item}>
                    <div className={css.openFor}>
                        <h3 className={css.openFor_title}>
                            Open for Jobs
                        </h3>
                        <Switch 
                            className={css.openFor_switch}
                            active={state.open_to_collaborate}
                            onClick={() => setState({ open_to_collaborate: !state.open_to_collaborate })}
                        />
                    </div>
                </div>

                <div className={css.item}>
                    <h3 className={css.title}>Type of work</h3>

                    <MultiSelect 
                        data={(state.works || []).map(item => ({value: item, label: item}))}
                        onChange={works => setState({ works: works.map(item => item.label) })}
                        addLabel="Add Tag"
                    />
                </div>
                <Button 
                    color="green" 
                    className={css.saveBtn}
                    onClick={handleSubmit}
                >
                    <span>Save</span>
                </Button>
            </div>
        </div>
    );
}

export default Profile;
