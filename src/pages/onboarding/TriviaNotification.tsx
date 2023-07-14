import { useEffect, useState } from "react";
import { TriviaNotification as Trivia } from 'ui/trivia-notification';

const TriviaNotification = () => {
    const [currentTitle, setCurrentTitle] = useState('');
    const [currentText, setCurrentText] = useState('');
    const [isVisible, setIsVisible] = useState(false);

    const memberType = localStorage.getItem('account_type');

    useEffect(() => {
        setTimeout(() => {
            setCurrentTitle('FORUMS PERFECT FOR DISCUSSIONS')
            setCurrentText('Notify and discuss with you community about all proposals at one place');
            setIsVisible(true);
            setTimeout(() => {
                setIsVisible(false);
            }, 10000);
        }, 10000);

        setTimeout(() => {
            if (memberType === 'contributor') {
                setCurrentTitle('SET UP CONTRIBUTOR PROFILE')
                setCurrentText('Every Admin also have their own Contributor profile on Samudai');
            } else {
                setCurrentTitle('EXPLORE OPPORTUNITIES')
                setCurrentText('Explore jobs, bounties all at one place opportunity');
            }
            setIsVisible(true);
            setTimeout(() => {
                setIsVisible(false);
            }, 10000);
        }, 40000);

        setTimeout(() => {
            setCurrentTitle('CONNECT AND ENGAGE')
            setCurrentText('Connect with your peers, colleagues and bounty mates and form meaningful long-term relationships');
            setIsVisible(true);
            setTimeout(() => {
                setIsVisible(false);
            }, 10000);
        }, 100000);

        setTimeout(() => {
            setCurrentTitle('ALL PROJECTS AT ONE PLACE')
            setCurrentText('Samudai organizes and collects all your project progress at one place');
            setIsVisible(true);
            setTimeout(() => {
                setIsVisible(false);
            }, 10000);
        }, 140000);
    }, [memberType]);

    if (!isVisible) {
        return null;
    }

    return (
        <Trivia
            title={currentTitle}
            text={currentText}
        />
    )
}

export default TriviaNotification;