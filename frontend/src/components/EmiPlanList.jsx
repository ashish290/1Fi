const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(amount);
};

const EmiPlanList = ({ plans, selectedPlan, onPlanSelect }) => {
    if (!plans || plans.length === 0) {
        return (
            <div className="emi-section">
                <div className="emi-header">No EMI plans available for this variant.</div>
            </div>
        );
    }

    return (
        <div className="emi-section">
            <div className="emi-header">
                EMI plans backed by mutual funds
            </div>

            <div className="emi-plans-list">
                {plans.map((plan) => {
                    const isSelected = selectedPlan?.id === plan.id;
                    const isZeroInterest = parseFloat(plan.interest_rate) === 0;

                    return (
                        <div
                            key={plan.id}
                            className={`emi-plan-card ${isSelected ? 'selected' : ''}`}
                            onClick={() => onPlanSelect(plan)}
                        >
                            <div className="emi-plan-left">
                                <div className="emi-plan-amount">
                                    {formatCurrency(plan.monthly_payment)} x {plan.tenure} months
                                </div>
                                {parseFloat(plan.cashback) > 0 && (
                                    <div className="emi-plan-cashback">
                                        Additional cashback of {formatCurrency(plan.cashback)}
                                    </div>
                                )}
                            </div>

                            <div className="emi-plan-right">
                                <div className={`emi-plan-interest ${isZeroInterest ? 'zero' : ''}`}>
                                    {isZeroInterest ? '0% interest' : `${plan.interest_rate}% interest`}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default EmiPlanList;
