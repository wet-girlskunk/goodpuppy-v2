import {
  Text,
  FlatList,
} from "react-native";
import { useTheme } from "../../../src/theme";

import { LedgerItemProps } from './ledger-item';

import LedgerItem from './ledger-item';

import { useLedgers } from "../../../src/ledgers";

function renderLedgerItem({ item }: { item: LedgerItemProps }) {
  return (<LedgerItem id={item.id} type={item.type} quant={item.quant} reason={item.reason} created={item.created} givenToName={item.givenToName} givenByName={item.givenByName} />)
}

export default function Ledger({ max = 0 }: { max?: number }) {
  const { styles } = useTheme();

  const { entries, loading } = useLedgers();
  if (loading && entries === null) {
    return <Text style={styles.subh}>loading ledger...</Text>;
  }

  const entriesToShow =
    max > 0 ?
      entries?.slice(0, max) : // Show only a max number of entries if specified
      entries;

  return entries !== null && entries?.length > 0 ? (
    <FlatList
      data={entriesToShow ?? []}
      renderItem={renderLedgerItem}
      keyExtractor={item => item.id}
    />
  ) : <Text style={styles.tits2}>No ledger items yet!</Text>
}