export const getObservationLabel = (observationLabel: string): string => {
    return observationLabel.replace(/_/g, " ");
};
