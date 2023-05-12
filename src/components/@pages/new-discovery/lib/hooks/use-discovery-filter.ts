import { useObjectState } from "hooks/use-object-state";
import { DiscoveryFilterInputs } from "../../types";
import { getDiscoverySort } from "../utils";

const sortData = getDiscoverySort()['Team Members'];

export const useDiscoveryFilter = () => {
    const [filter, setFilter] = useObjectState<DiscoveryFilterInputs>({
        search: '',
        sort: sortData[0],
        dao_types: [],
        members: [],
        tags: [],
        open_to_collaborate: true,
    });

    return { filter, setFilter };
}