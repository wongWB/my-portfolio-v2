function Introduction({ IntroductionText }: { IntroductionText: string }) {
    return (
        <div className="introduction">
            <p>{IntroductionText}</p>
        </div>
    );
}

export default Introduction;